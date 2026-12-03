// Fitxer generat automàticament des de TypeORM

import { Documento } from "./documento"
import { Factura } from "./factura"

export interface Albaran extends Documento {

    factura: Factura,
    
}
