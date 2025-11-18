"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("./prisma"));
async function main() {
    const user = await prisma_1.default.user.create({
        data: {
            email: "test@example.com",
            password: "hashedpassword",
            name: "Test User",
        },
    });
    console.log("Created user:", user);
}
main()
    .then(() => prisma_1.default.$disconnect())
    .catch(async (e) => {
    console.error(e);
    await prisma_1.default.$disconnect();
});
