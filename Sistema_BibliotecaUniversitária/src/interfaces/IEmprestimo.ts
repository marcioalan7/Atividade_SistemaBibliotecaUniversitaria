export default interface IEmprestimo{
    verificarDisponibilidade(): boolean
    marcarEmprestimo(): void
    devolverItem(): void
    informarPrazo(): number
}