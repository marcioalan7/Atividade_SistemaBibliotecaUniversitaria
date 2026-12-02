import Item from './Item'
import IEmprestimo from '../interfaces/IEmprestimo'

export default class Equipamento extends Item implements IEmprestimo{

    informarPrazo(): number {
        return 1
    }
}