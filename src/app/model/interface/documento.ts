// Fitxer generat automàticament des de TypeORM

import { Transaccion } from "./transaccion"
import { AgenteComercial } from "./agentecomercial"
import { Poblacion } from "./poblacion"
import { Local } from "./local"

export interface Documento {

    id: number,

    fecha: Date,
    //Document 1-M Transaccion

    transacciones: Transaccion[],
    //Document M-1 AgenteComercial

    agenteComercial: AgenteComercial,
    //Document M-1 Local

    local: Local,

}
