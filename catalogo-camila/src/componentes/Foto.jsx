import { useEffect, useRef, useState } from 'react';

const VACIA = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const paquetes = new Map(); // paquete -> descarga en curso o lista
const listas = new Map(); // foto -> dirección temporal

function bajar(ruta) {
  if (!paquetes.has(ruta)) {
    const descarga = fetch(ruta).then((r) => {
      if (!r.ok) throw new Error(`No se pudo cargar ${ruta}`);
      return r.arrayBuffer();
    });
    descarga.catch(() => paquetes.delete(ruta)); // permite volver a intentar
    paquetes.set(ruta, descarga);
  }
  return paquetes.get(ruta);
}

async function abrir(foto) {
  const datos = await bajar(foto.paquete);
  if (!listas.has(foto)) listas.set(foto, URL.createObjectURL(new Blob([datos.slice(foto.inicio, foto.fin)], { type: 'image/jpeg' })));
  return listas.get(foto);
}

// Muestra una foto y solo la descarga cuando está por verse en pantalla
export default function Foto({ foto, alt = '' }) {
  const ref = useRef(null);
  const suelta = typeof foto === 'string';
  const [src, setSrc] = useState(() => (suelta ? foto : listas.get(foto)));

  useEffect(() => {
    if (suelta || src) return undefined;
    let activo = true;
    const vigia = new IntersectionObserver((vistas) => {
      if (!vistas.some((v) => v.isIntersecting)) return;
      vigia.disconnect();
      abrir(foto)
        .catch(() => new Promise((ok) => { setTimeout(ok, 1500); }).then(() => abrir(foto)))
        .then((url) => activo && setSrc(url), () => {});
    }, { rootMargin: '300px' });
    vigia.observe(ref.current);
    return () => { activo = false; vigia.disconnect(); };
  }, [foto, suelta, src]);

  return <img ref={ref} src={src || VACIA} alt={alt} loading={suelta ? 'lazy' : undefined} />;
}
