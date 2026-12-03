// Fitxer generat automàticament des de TypeORM

import { Transaccion } from "./transaccion";

/*export enum Iva {
    VEINTIUNO = 21,
    CATORCE=14,
    DIEZ=10,
    CERO=0
}*/

export interface Iva {

    id: number,

    nombre: string,

    valor: number,

    transacciones: Transaccion[],
}
