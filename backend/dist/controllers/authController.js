"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePassword = exports.resetPassword = exports.forgotPassword = exports.getMe = exports.login = exports.register = void 0;
const database_1 = require("../config/database");
const auth_1 = require("../utils/auth");
const email_1 = require("../utils/email");
const register = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if user exists
        const existingUser = await (0, database_1.query)('SELECT id FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            res.status(400).json({
                success: false,
                message: 'Email sudah terdaftar',
            });
            return;
        }
        // Hash password
        const passwordHash = await (0, auth_1.hashPassword)(password);
        // Create user
        const result = await (0, database_1.query)('INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at', [email, passwordHash]);
        const user = result.rows[0];
        const token = (0, auth_1.generateToken)(user.id);
        // Send welcome email (non-blocking)
        try {
            await (0, email_1.sendWelcomeEmail)(email);
        }
        catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
        }
        res.status(201).json({
            success: true,
            message: 'Registrasi berhasil',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    createdAt: user.created_at,
                },
                token,
            },
        });
    }
    catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find user
        const result = await (0, database_1.query)('SELECT id, email, password_hash FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            res.status(401).json({
                success: false,
                message: 'Email atau password salah',
            });
            return;
        }
        const user = result.rows[0];
        // Verify password
        const isValidPassword = await (0, auth_1.comparePassword)(password, user.password_hash);
        if (!isValidPassword) {
            res.status(401).json({
                success: false,
                message: 'Email atau password salah',
            });
            return;
        }
        const token = (0, auth_1.generateToken)(user.id);
        res.json({
            success: true,
            message: 'Login berhasil',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                },
                token,
            },
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.login = login;
const getMe = async (req, res) => {
    try {
        const userId = req.userId;
        const result = await (0, database_1.query)('SELECT id, email, created_at FROM users WHERE id = $1', [userId]);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User tidak ditemukan',
            });
            return;
        }
        const user = result.rows[0];
        res.json({
            success: true,
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    createdAt: user.created_at,
                },
            },
        });
    }
    catch (error) {
        console.error('Get me error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getMe = getMe;
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const result = await (0, database_1.query)('SELECT id FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            // Don't reveal if email exists
            res.json({
                success: true,
                message: 'Jika email terdaftar, link reset password akan dikirimkan.',
            });
            return;
        }
        const resetToken = (0, auth_1.generateResetToken)();
        const resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
        await (0, database_1.query)('UPDATE users SET reset_token = $1, reset_token_expires = $2 WHERE email = $3', [resetToken, resetTokenExpires, email]);
        // Send reset email (non-blocking)
        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password`;
        try {
            await (0, email_1.sendPasswordResetEmail)(email, resetToken, resetUrl);
        }
        catch (emailError) {
            console.error('Failed to send reset email:', emailError);
        }
        res.json({
            success: true,
            message: 'Jika email terdaftar, link reset password akan dikirimkan.',
        });
    }
    catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;
        const result = await (0, database_1.query)('SELECT id FROM users WHERE reset_token = $1 AND reset_token_expires > NOW()', [token]);
        if (result.rows.length === 0) {
            res.status(400).json({
                success: false,
                message: 'Token tidak valid atau sudah expired',
            });
            return;
        }
        const userId = result.rows[0].id;
        const passwordHash = await (0, auth_1.hashPassword)(password);
        await (0, database_1.query)('UPDATE users SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL WHERE id = $2', [passwordHash, userId]);
        res.json({
            success: true,
            message: 'Password berhasil direset',
        });
    }
    catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.resetPassword = resetPassword;
const changePassword = async (req, res) => {
    try {
        const userId = req.userId;
        const { currentPassword, newPassword } = req.body;
        const result = await (0, database_1.query)('SELECT password_hash FROM users WHERE id = $1', [userId]);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User tidak ditemukan',
            });
            return;
        }
        const isValidPassword = await (0, auth_1.comparePassword)(currentPassword, result.rows[0].password_hash);
        if (!isValidPassword) {
            res.status(400).json({
                success: false,
                message: 'Password saat ini salah',
            });
            return;
        }
        const newPasswordHash = await (0, auth_1.hashPassword)(newPassword);
        await (0, database_1.query)('UPDATE users SET password_hash = $1 WHERE id = $2', [newPasswordHash, userId]);
        res.json({
            success: true,
            message: 'Password berhasil diubah',
        });
    }
    catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.changePassword = changePassword;
//# sourceMappingURL=authController.js.map