import Item from './Item'
import IEmprestimo from '../interfaces/IEmprestimo'

export default class Livro extends Item implements IEmprestimo{

    informarPrazo(): number {
        return 14
    }
}