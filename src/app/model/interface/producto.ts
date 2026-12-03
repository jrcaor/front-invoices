// Fitxer generat automàticament des de TypeORM

import { Transaccion } from "./transaccion"
import { Distribucion } from "./distribucion"

export interface Producto {

    id: number,

    cantidad: number,

    nombre: string,

    transacciones: Transaccion[],

    distribuciones: Distribucion[],
}
