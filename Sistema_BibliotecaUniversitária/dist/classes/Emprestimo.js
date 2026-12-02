"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Emprestimo {
    aluno;
    item;
    dataEmprestimo;
    dataDevolucao;
    constructor(aluno, item) {
        this.aluno = aluno;
        this.item = item;
        this.dataEmprestimo = new Date();
        this.dataDevolucao = new Date();
        this.dataDevolucao.setDate(this.dataEmprestimo.getDate() + this.item.informarPrazo());
    }
}
exports.default = Emprestimo;
