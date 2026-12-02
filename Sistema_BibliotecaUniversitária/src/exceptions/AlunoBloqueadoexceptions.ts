import BibliotecaExceptions from "./BibliotecaExceptions" 

export default class AlunoBloqueadoExceptions extends BibliotecaExceptions{
    constructor(mensagem: string){
        super(mensagem)
    }
}