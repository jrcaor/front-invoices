// Fitxer generat automàticament des de TypeORM

import { Producto } from "./producto"
import { Almacen } from "./almacen"

export interface Distribucion {

    id: number,

    lote: string,

    cantidad: number,

    producto: Producto,

    almacen: Almacen,
}
