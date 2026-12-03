// Fitxer generat automàticament des de TypeORM

import { Distribucion } from "./distribucion"
import { Poblacion } from "./poblacion"

export interface Almacen {

    id: number,

    nombre: string,

    calle: string,

    numeroCalle: string,

    piso: string,

    numeropiso: string,

    distribuciones: Distribucion[],

        poblacion: Poblacion,
}
