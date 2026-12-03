// Fitxer generat automàticament des de TypeORM

import { Provincia } from "./provincia"
import { AgenteComercial } from "./agentecomercial"
import { Almacen } from "./almacen"
import { Local } from "./local"
import { Documento } from "./documento"

export interface Poblacion {

    id: number,

    nombre: string,

    codPostal: string,

    provincia: Provincia,

    agentes: AgenteComercial[],

    locales: Local[],

    documentos: Documento[],

    almacenes: Almacen[],
}
