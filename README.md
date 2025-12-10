
# Tienda React + Vite

Proyecto de ejemplo: pequeña tienda con listado y detalle de productos, carrito y panel admin protegido.
Incluye un cliente HTTP en `src/api/client.js` y un script para importar `public/data/products.json` a MockAPI.

**Requisitos**
- Node.js (recomendado >= 18 para scripts con `fetch` nativo).
- npm.
- PowerShell (Windows) para los comandos incluidos.

**Instalación**
- Abrir la carpeta del proyecto:
- Instalar dependencias:
  npm install

**Scripts útiles**
- Desarrollo: npm run dev
- Build: npm run build
- Preview: npm run preview

**Configuración de la API (MockAPI)**
- Puedes conectar MockAPI sin `.env` (formas alternativas están abajo). La manera recomendada es crear `.env` con:
  VITE_API_BASE_URL=https://<tu-subdominio>.mockapi.io/api



**Importar datos a MockAPI**
- Archivo de datos de ejemplo: .
- Script incluido: `scripts/import-mockapi.js`
  - Modos disponibles: append | replace | upsert
  - Ejemplo (PowerShell):
    $env:MOCKAPI_BASE='https://<tu-subdominio>.mockapi.io/api'; node .\scripts\import-mockapi.js replace
  

**Cliente HTTP**
- Archivo: `src/api/client.js`
- Métodos disponibles: get, post, put, del (o request)
- Ejemplo de uso:
  import api from './api/client';
  const products = await api.get('/products'); // devuelve JSON directamente

**Rutas de la app**
- / — Lista de productos (`src/components/ItemListContainer/ItemListContainer.jsx`)
- /detail/:id — Detalle de producto (`src/components/ItemDetailContainer/ItemDetailContainer.jsx`)
- /cart — Carrito (`src/components/Cart/Cart.jsx`)
- /login — Login admin (`src/components/Login/Login.jsx`)
- /admin — Panel admin protegido (`src/components/Admin/Admin.jsx`), requiere login

**Admin protegido**
- Contexto de autenticación: `src/context/AuthContext/*`
- Credenciales de ejemplo: admin / admin
- Funcionalidades: listar, crear y borrar productos (usa api.post, api.put, api.del)

**Carrito**
- Implementado con `CartContext` en `src/context/CartContext/*`
- Hook: `useCartContext()`
- Funciones principales: addToCart, removeFromCart, clearCart, getTotalPrice, getTotalItems

**Formato de los datos**
- Ejemplo de producto en `public/data/products.json`:
  {
    "id": "1",
    "name": "Budín de limón",
    "price": 4500,
    "category": "dulce",
    "description": "Budín húmedo de limón con glaseado casero.",
    "imageUrl": "/images/budin-limon.jpg"
  }
