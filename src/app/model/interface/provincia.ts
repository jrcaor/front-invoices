// Fitxer generat automàticament des de TypeORM

import { Pais } from "./pais"
import { Poblacion } from "./poblacion"

export interface Provincia {

    id: number,

    nombre: string,

    pais: Pais,

    poblaciones: Poblacion[],
}
