"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BibliotecaExceptions_1 = __importDefault(require("./BibliotecaExceptions"));
class AlunoNaoEncontradoExceptions extends BibliotecaExceptions_1.default {
    constructor(mensagem) {
        super(mensagem);
    }
}
exports.default = AlunoNaoEncontradoExceptions;
