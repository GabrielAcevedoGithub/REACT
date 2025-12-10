
import 'dotenv/config';
import fs from 'fs/promises';
import path from 'path';

const MODE = process.argv[2] || 'append'; // append | replace | upsert
const BASE = process.env.MOCKAPI_BASE || process.env.VITE_API_BASE_URL;
if (!BASE) {
  console.error('Define MOCKAPI_BASE o VITE_API_BASE_URL con la base URL de MockAPI (ej. https://xxxx.mockapi.io)');
  process.exit(1);
}

const DATA_FILE = path.resolve('./public/data/products.json');

async function apiGet(pathname) {
  const res = await fetch(`${BASE.replace(/\/$/, '')}/${pathname.replace(/^\/+/, '')}`);
  return res.json();
}
async function apiPost(pathname, body) {
  const res = await fetch(`${BASE.replace(/\/$/, '')}/${pathname.replace(/^\/+/, '')}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API Error: ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}
async function apiPut(pathname, body) {
  const res = await fetch(`${BASE.replace(/\/$/, '')}/${pathname.replace(/^\/+/, '')}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}
async function apiDelete(pathname) {
  const res = await fetch(`${BASE.replace(/\/$/, '')}/${pathname.replace(/^\/+/, '')}`, {
    method: 'DELETE',
  });
  return res;
}

async function run() {
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const items = JSON.parse(raw);

  console.log(`Modo: ${MODE}`);
  console.log(`Base: ${BASE}`);
  if (MODE === 'replace') {
    console.log('Borrando todos los productos existentes en MockAPI...');
    const existing = await apiGet('products');
    for (const p of existing) {
      await apiDelete(`products/${p.id}`);
      console.log('Deleted', p.id);
    }
  }

  if (MODE === 'append') {
    for (const it of items) {
      const payload = { ...it };
      delete payload.id; // dejar que MockAPI asigne id
      const created = await apiPost('products', payload);
      console.log('Created', created.id);
    }
  } else if (MODE === 'upsert') {
    const existing = await apiGet('products');
    for (const it of items) {
      // buscar por name (puedes cambiar la clave)
      const found = existing.find(e => String(e.name) === String(it.name));
      const payload = { ...it };
      delete payload.id;
      if (found) {
        const updated = await apiPut(`products/${found.id}`, payload);
        console.log('Updated', found.id);
      } else {
        const created = await apiPost('products', payload);
        console.log('Created', created.id);
      }
    }
  } else if (MODE === 'replace') {
    for (const it of items) {
      const payload = { ...it };
      delete payload.id;
      const created = await apiPost('products', payload);
      console.log('Created', created.id);
    }
  } else {
    console.error('Modo no reconocido. Usa append|replace|upsert');
    process.exit(1);
  }

  console.log('Import completed.');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});