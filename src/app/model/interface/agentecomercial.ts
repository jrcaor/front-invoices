// Fitxer generat automàticament des de TypeORM

import { Poblacion } from "./poblacion"
import { Documento } from "./documento"
import { Local } from "./local"

export interface AgenteComercial {

    id: number,

    nombre: string,

    apellidos: string,

    nif_dni: string,

    telefono: string,

    email: string,

    calle: string,

    numCalle: string,

    piso: string,

    numPuerta: string,

    poblacion: Poblacion,

    documentos: Documento[],
    
}

export interface Cliente extends AgenteComercial {

    locales: Local[],

}

export interface Proveedor extends AgenteComercial {
}

export interface MiEmpresa extends AgenteComercial {
    
}
