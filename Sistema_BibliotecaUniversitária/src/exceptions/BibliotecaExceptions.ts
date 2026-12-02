export default class BibliotecaExceptions extends Error{
    constructor(mensagem: string){
        super(mensagem)
        this.name = new.target.name
    }
}