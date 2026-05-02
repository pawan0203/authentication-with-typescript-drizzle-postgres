"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApplication = createApplication;
const express_1 = __importDefault(require("express"));
function createApplication() {
    const app = (0, express_1.default)();
    // middleware
    // routes
    app.get('/', (req, res) => {
        return res.json({ message: "welcome" });
    });
    return app;
}
//# sourceMappingURL=index.js.map