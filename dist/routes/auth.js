"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const validate_1 = require("../middleware/validate");
const authValidation_1 = require("../validation/authValidation");
const authController_1 = require("../controllers/authController");
const router = express_1.default.Router();
router.post("/register", (0, validate_1.validate)(authValidation_1.signUpSchema), authController_1.register);
router.post("/login", (0, validate_1.validate)(authValidation_1.signInSchema), authController_1.login);
router.post("/logout", authController_1.logout);
exports.default = router;
