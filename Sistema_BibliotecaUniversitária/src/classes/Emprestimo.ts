import Aluno from './Aluno'
import Item from './Item'

export default class Emprestimo{
    public dataEmprestimo: Date
    public dataDevolucao: Date

    constructor(
        public aluno: Aluno,
        public item: Item
    ){
        this.dataEmprestimo = new Date()
        this.dataDevolucao = new Date()
        this.dataDevolucao.setDate(this.dataEmprestimo.getDate() + this.item.informarPrazo())
    }
}