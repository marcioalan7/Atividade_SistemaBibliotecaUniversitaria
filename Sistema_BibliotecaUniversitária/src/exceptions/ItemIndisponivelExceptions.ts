import BibliotecaExceptions from "./BibliotecaExceptions" 

export default class ItemIndisponivelExceptions extends BibliotecaExceptions{
    constructor(mensagem: string){
        super(mensagem)
    }
}