import BibliotecaExceptions from "./BibliotecaExceptions" 

export default class ItemNaoEncontradoExceptions extends BibliotecaExceptions{
    constructor(mensagem: string){
        super(mensagem)
    }
}