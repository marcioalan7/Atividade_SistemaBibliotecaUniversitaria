"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Item {
    titulo;
    codigo;
    emprestado = false;
    constructor(titulo, codigo, emprestado = false) {
        this.titulo = titulo;
        this.codigo = codigo;
        this.titulo = titulo;
        this.codigo = codigo;
        this.emprestado = emprestado;
    }
    verificarDisponibilidade() {
        if (this.emprestado === false) {
            return true;
        }
        else {
            return false;
        }
    }
    marcarEmprestimo() {
        this.emprestado = true;
    }
    devolverItem() {
        this.emprestado = false;
    }
}
exports.default = Item;
