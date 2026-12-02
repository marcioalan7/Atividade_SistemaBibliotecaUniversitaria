"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Aluno {
    nome;
    matricula;
    bloqueado;
    constructor(nome, matricula, bloqueado = false) {
        this.nome = nome;
        this.matricula = matricula;
        this.bloqueado = bloqueado;
    }
}
exports.default = Aluno;
