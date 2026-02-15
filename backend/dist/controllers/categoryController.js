"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.createCategory = exports.getCategories = void 0;
const database_1 = require("../config/database");
const getCategories = async (req, res) => {
    try {
        const userId = req.userId;
        const { type } = req.query;
        let queryText = `
      SELECT * FROM categories 
      WHERE (user_id = $1 OR user_id = '00000000-0000-0000-0000-000000000000')
    `;
        const params = [userId];
        if (type) {
            queryText += ` AND type = $2`;
            params.push(type);
        }
        queryText += ` ORDER BY name ASC`;
        const result = await (0, database_1.query)(queryText, params);
        res.json({
            success: true,
            data: result.rows,
        });
    }
    catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getCategories = getCategories;
const createCategory = async (req, res) => {
    try {
        const userId = req.userId;
        const { name, type, color } = req.body;
        // Check if category already exists for this user
        const existing = await (0, database_1.query)('SELECT id FROM categories WHERE user_id = $1 AND name = $2 AND type = $3', [userId, name, type]);
        if (existing.rows.length > 0) {
            res.status(400).json({
                success: false,
                message: 'Kategori dengan nama ini sudah ada',
            });
            return;
        }
        const result = await (0, database_1.query)('INSERT INTO categories (user_id, name, type, color) VALUES ($1, $2, $3, $4) RETURNING *', [userId, name, type, color || (type === 'income' ? '#22C55E' : '#EF4444')]);
        res.status(201).json({
            success: true,
            message: 'Kategori berhasil dibuat',
            data: result.rows[0],
        });
    }
    catch (error) {
        console.error('Create category error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.createCategory = createCategory;
const updateCategory = async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const { name, color } = req.body;
        // Check if category exists and belongs to user
        const existing = await (0, database_1.query)('SELECT id FROM categories WHERE id = $1 AND user_id = $2', [id, userId]);
        if (existing.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Kategori tidak ditemukan',
            });
            return;
        }
        const result = await (0, database_1.query)('UPDATE categories SET name = COALESCE($1, name), color = COALESCE($2, color) WHERE id = $3 AND user_id = $4 RETURNING *', [name, color, id, userId]);
        res.json({
            success: true,
            message: 'Kategori berhasil diupdate',
            data: result.rows[0],
        });
    }
    catch (error) {
        console.error('Update category error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.updateCategory = updateCategory;
const deleteCategory = async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        // Check if category exists and belongs to user
        const existing = await (0, database_1.query)('SELECT id FROM categories WHERE id = $1 AND user_id = $2', [id, userId]);
        if (existing.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Kategori tidak ditemukan',
            });
            return;
        }
        await (0, database_1.query)('DELETE FROM categories WHERE id = $1 AND user_id = $2', [id, userId]);
        res.json({
            success: true,
            message: 'Kategori berhasil dihapus',
        });
    }
    catch (error) {
        console.error('Delete category error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.deleteCategory = deleteCategory;
//# sourceMappingURL=categoryController.js.map