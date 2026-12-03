// Fitxer generat automàticament des de TypeORM

import { Poblacion } from "./poblacion"
import { Cliente } from "./agentecomercial"
import { Documento } from "./documento"

export interface Local {

    id: number,

    numero: number,

    calle: string,

    numCalle: string,

    piso: string,

    numPuerta: string,

    propietario: Cliente,

    poblacion: Poblacion,

    documentos: Documento[],

}
