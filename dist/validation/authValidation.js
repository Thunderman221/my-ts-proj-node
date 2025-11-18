"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signInSchema = exports.signUpSchema = void 0;
// src/validation/authValidation.ts
const joi_1 = __importDefault(require("joi"));
exports.signUpSchema = joi_1.default.object({
    email: joi_1.default.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
        "string.empty": "Email is required",
        "string.email": "Please enter a valid email address",
    }),
    password: joi_1.default.string().min(6).required().messages({
        "string.empty": "Password is required",
        "string.min": "Password must be at least 6 characters long",
    }),
    name: joi_1.default.string().min(2).required().messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 2 characters long",
    }),
});
exports.signInSchema = joi_1.default.object({
    email: joi_1.default.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
        "string.empty": "Email is required",
        "string.email": "Please enter a valid email address",
    }),
    password: joi_1.default.string().required().messages({
        "string.empty": "Password is required",
    }),
});
