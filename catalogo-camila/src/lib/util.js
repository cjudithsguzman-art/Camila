export const pesos = (n) => '$' + n.toLocaleString('es-MX');
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
export const normal = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const piezas = (lista) => Object.values(lista).reduce((a, b) => a + b, 0);
export const suma = (lista, porId) => Object.entries(lista).reduce((a, [id, n]) => a + porId[id].precio * n, 0);
export const quedan = (p) => (p.stock === 1 ? 'Última pieza' : `${p.stock} disponibles`);

// Foto dentro de un paquete, o archivo suelto si no está en fotos.js
function foto(cat, id) {
  const base = `/catalogos/${cat.slug}/`;
  const lugar = cat.fotos?.[id];
  return lugar ? { paquete: `${base}${lugar[0]}.bin`, inicio: lugar[1], fin: lugar[2] } : `${base}${id}.jpg`;
}

// Convierte la configuración en lo que usan los componentes
export function preparar(cat) {
  const lista = cat.productos.map(([id, nombre, precio, stock, categoria]) => ({
    id, nombre, precio, stock, categoria, foto: foto(cat, id),
  }));
  return { ...cat, lista, porId: Object.fromEntries(lista.map((p) => [p.id, p])) };
}

// Copia texto; si el navegador bloquea el portapapeles, usa el método anterior
export async function copiarTexto(texto, dentroDe) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = texto;
    t.readOnly = true;
    t.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    dentroDe.append(t);
    t.select();
    const listo = document.execCommand("copy");
    t.remove();
    return listo;
  }
}

export function mensaje(pedido, cat, canal) {
  const { porId } = cat;
  const lineas = Object.entries(pedido).map(([id, n]) => {
    const p = porId[id];
    return `${n} x ${p.nombre} [${id.toUpperCase()}] ${p.precio ? pesos(p.precio * n) : 'precio por confirmar'}`;
  });
  const falta = Object.keys(pedido).some((id) => !porId[id].precio);
  return `Hola ${cat.vendedora}, quiero hacer este pedido (${canal.etiqueta}):\n\n${lineas.join('\n')}\n\nTotal: ${pesos(suma(pedido, porId))}${falta ? ' más los precios por confirmar' : ''}`;
}
