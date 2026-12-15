import negocio from '../data/negocio.json';
import catalogo from '../data/productos.json';
import type { ImageMetadata } from 'astro';

export { negocio, catalogo };
export type Producto = (typeof catalogo.productos)[number];

/** true solo si negocio.json tiene un número de WhatsApp. Si está vacío, se ocultan todos los botones de WhatsApp. */
export const hayWhatsApp = negocio.whatsapp.trim() !== '';

/** Enlace de WhatsApp con mensaje prellenado. */
export function enlaceWhatsApp(mensaje: string = negocio.whatsappMensaje) {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const enlaceTelefono = `tel:${negocio.telefonoLink}`;

const d = negocio.direccion;
export const direccionCompleta = `${d.calle}, ${d.colonia}, ${d.alcaldia}, ${d.ciudad}, C.P. ${d.codigoPostal}`;
const consultaMapa = encodeURIComponent(`${negocio.nombre}, ${d.calle}, ${d.colonia}, ${d.alcaldia}, ${d.codigoPostal} ${d.ciudad}`);
export const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;
export const enlaceComoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`;
export const embedMapa = `https://www.google.com/maps?q=${consultaMapa}&output=embed`;

/** Busca una foto por nombre de archivo en src/assets/productos/. */
const fotos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/productos/*.{png,jpg,jpeg,webp}', { eager: true });
export function fotoProducto(archivo: string): ImageMetadata {
  const f = fotos[`/src/assets/productos/${archivo}`];
  if (!f) throw new Error(`No encontré la imagen "${archivo}" en src/assets/productos/. Revisa que el nombre en productos.json sea idéntico al del archivo.`);
  return f.default;
}

export function nombreCategoria(id: string) {
  return catalogo.categorias.find((c) => c.id === id)?.nombre ?? id;
}

export const anios = new Date().getFullYear() - negocio.fundacion;
