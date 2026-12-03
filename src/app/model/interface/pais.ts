// Fitxer generat automàticament des de TypeORM

import { Provincia } from "./provincia"

export interface Pais {

    id: number,

    nombre: string,

    provincias: Provincia[],
}
