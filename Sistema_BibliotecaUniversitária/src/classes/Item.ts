import IEmprestimo from "../interfaces/IEmprestimo"

export default abstract class Item implements IEmprestimo{
    private emprestado: boolean = false

    constructor(
        public titulo: string,
        public codigo: number,
        emprestado: boolean = false
    ){
        this.titulo = titulo
        this.codigo = codigo
        this.emprestado = emprestado
    }

    verificarDisponibilidade(): boolean {
        if(this.emprestado === false){
            return true
        } else {
            return false
        }
    }

    marcarEmprestimo(): void {
        this.emprestado = true
    }

    devolverItem(): void {
        this.emprestado = false
    }

    abstract informarPrazo(): number
}