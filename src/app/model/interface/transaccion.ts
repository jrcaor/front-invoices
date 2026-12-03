// Fitxer generat automàticament des de TypeORM

import { Producto } from "./producto";
import { Documento } from "./documento";
import { Iva } from "./iva";
import { UnidadDeMedida } from "./unidaddemedida";

export interface Transaccion {

  id: number,

  fecha: Date,

  unidadDeMedida: UnidadDeMedida,

  precioDeUnidad: number,

  unidad: number,

  cantidad: number,

  precioPorUnidadDeMedida: number,

  lote: string,

  iva: Iva,

  producto: Producto,

  documento: Documento,
}
