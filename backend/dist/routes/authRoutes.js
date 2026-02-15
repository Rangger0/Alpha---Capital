"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
router.post('/register', validation_1.registerValidation, authController_1.register);
router.post('/login', validation_1.loginValidation, authController_1.login);
router.get('/me', auth_1.authenticate, authController_1.getMe);
router.post('/forgot-password', validation_1.forgotPasswordValidation, authController_1.forgotPassword);
router.post('/reset-password', validation_1.resetPasswordValidation, authController_1.resetPassword);
router.post('/change-password', auth_1.authenticate, authController_1.changePassword);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map