"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BibliotecaExceptions extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = new.target.name;
    }
}
exports.default = BibliotecaExceptions;
