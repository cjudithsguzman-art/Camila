# Catálogo web (React + Vite)

## 1. Probarlo en tu computadora

1. Instala Node.js versión 22 o más nueva (la opción "LTS") desde https://nodejs.org
2. Descomprime el ZIP y abre la terminal dentro de la carpeta `catalogo-camila`.
3. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

4. Ábrelo:

   ```bash
   npm run dev
   ```

   Entra a la dirección que aparece, normalmente http://localhost:5173

5. Antes de publicar, revisa que se construya sin errores:

   ```bash
   npm run build
   ```

## 2. Publicarlo en Vercel

**Opción A: con la terminal**

```bash
npx vercel --prod
```

Inicia sesión cuando lo pida y acepta las opciones sugeridas. Al final te da el enlace público.

**Opción B: con GitHub**

1. Crea un repositorio nuevo en GitHub y arrastra todo el contenido de esta carpeta (menos de 100 archivos, sin `node_modules` ni `dist`).
2. En Vercel elige "Add New > Project" e importa el repositorio.
3. Vercel detecta Vite. No cambies nada y presiona "Deploy".

Revisa las condiciones del plan gratis de Vercel (Hobby): está pensado para uso personal, no comercial.

## 3. Enlaces

| Enlace | Qué abre |
|---|---|
| `tusitio.com` | El catálogo principal |
| `tusitio.com/camila` | El catálogo de Camila |
| `tusitio.com/camila#revendedoras` | Canal revendedoras |
| `tusitio.com/camila#negocios` | Canal negocios |
| `tusitio.com/camila#para-ti` | Venta directa |

## 4. Crear otro catálogo sin programar desde cero

1. Copia la carpeta `src/catalogos/_plantilla` y nómbrala, por ejemplo, `src/catalogos/laura`.
2. En su `index.js` cambia `slug: 'laura'`, los textos, colores, WhatsApp, productos y paquetes.
3. Pon las fotos en `public/catalogos/laura/`. Cada foto se llama como la clave del producto: `p1.jpg`, `p2.jpg`.
4. Regístralo en `src/catalogos/index.js`:

   ```js
   import camila from './camila/index.js';
   import laura from './laura/index.js';

   export const catalogos = [camila, laura];
   ```

5. Publica de nuevo. Queda en `tusitio.com/laura`.

No uses como slug `assets`, `catalogos` ni `fuentes`.

## 5. Cambios comunes en el catálogo de Camila

- Precios, nombres y existencias: `src/catalogos/camila/productos.js`
- WhatsApp, textos, colores y paquetes: `src/catalogos/camila/index.js`
- Cambiar una foto: borra la línea de su clave en `src/catalogos/camila/fotos.js` y pon la foto nueva en `public/catalogos/camila/` con la clave como nombre, por ejemplo `c2a.jpg`.
- Producto nuevo: agrégalo en `productos.js` y pon su foto igual, por ejemplo `c60a.jpg`.

Cada paquete usa claves que deben existir en `productos.js`, con cantidades que no pasen de las existencias.

## 6. Estructura

```
catalogo-camila/
  index.html            título, descripción e icono
  package.json          dependencias y comandos
  vite.config.js
  vercel.json           rutas para Vercel
  public/
    icono.svg
    fuentes/            tipografías incluidas en el proyecto
    catalogos/camila/   301 fotos agrupadas en 51 archivos
  src/
    main.jsx  App.jsx  estilos.css
    catalogos/          un catálogo por carpeta, más la plantilla
    componentes/        portada, paquetes, productos, pedido, detalle
    lib/                pedido, canal activo y utilidades
```
