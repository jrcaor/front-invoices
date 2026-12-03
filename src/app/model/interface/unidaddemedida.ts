// Fitxer generat automàticament des de TypeORM

import { Transaccion } from "./transaccion"

export interface UnidadDeMedida {

    id: number,

    nombre: string,

    transacciones: Transaccion[],
}
