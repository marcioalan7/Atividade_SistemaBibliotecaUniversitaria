import BibliotecaExceptions from "./BibliotecaExceptions" 

export default class AlunoNaoEncontradoExceptions extends BibliotecaExceptions{
    constructor(mensagem: string){
        super(mensagem)
    }
}