// Fitxer generat automàticament des de TypeORM

import { Documento } from "./documento"
import { Albaran } from "./albaran"

export interface Factura extends Documento {

    albaranes: Albaran[],

}
