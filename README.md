# Demo — Asistente IA para Franquicias

Demo funcional del asistente con conocimiento de marca.
Next.js 14 + Google Gemini API (gratuita, sin tarjeta).

## Setup (5 minutos)

### 1. Instalar dependencias
```bash
npm install
```

### 2. Obtener API key gratis
- Ir a https://aistudio.google.com
- Click en "Get API key" → "Create API key"
- Sin tarjeta de crédito requerida

### 3. Configurar la key
```bash
cp .env.example .env.local
# Editar .env.local y pegar tu key de Gemini
```

### 4. Correr el demo
```bash
npm run dev
```

### 5. Abrir http://localhost:3000

## Deploy en Vercel
1. Subir a GitHub (repo privado recomendado)
2. Conectar en vercel.com → New Project → importar repo
3. En Environment Variables agregar: GEMINI_API_KEY = tu key
4. Deploy → URL pública lista en ~1 minuto

## Cómo usar en la reunión

**Vista Franquiciado**: preguntas sobre operaciones, recetas, proveedores.
El asistente responde solo con el contenido cargado y cita la fuente.

**Vista Franquiciador**: edita la base de conocimiento, guarda,
y el asistente responde con la información nueva al instante.

**Momento clave del demo**: cambia el teléfono del proveedor de carnes
en el panel del franquiciador → guarda → vuelve a preguntar.
El asistente responde con el dato actualizado. Eso demuestra el concepto completo.

## Antes de la reunión
Reemplaza el contenido de DEFAULT_KB en app/page.tsx
con información real de la marca.
