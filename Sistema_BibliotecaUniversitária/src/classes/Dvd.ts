import Item from './Item'
import IEmprestimo from '../interfaces/IEmprestimo'

export default class Dvd extends Item implements IEmprestimo{

    informarPrazo(): number {
        return 7
    }
}