## Conectar PostgreSQL y ejecutar el proyecto

1. Instala PostgreSQL y crea una base de datos (por ejemplo, `perfumeria`).
2. Copia `backend/.env.example` como `backend/.env` y completa la clave real de PostgreSQL. Para una base remota, configura `DATABASE_URL` en lugar de las variables locales; usa `DB_SSL=true` si el proveedor requiere TLS.
3. Ejecuta una sola vez el esquema y los datos de ejemplo desde la raíz del proyecto:

   ```bash
   psql -U postgres -d perfumeria -f backend/config/init.sql
   ```

   Si elegiste otro nombre de base de datos, sustituye `perfumeria`.
4. Copia `client/.env.example` como `client/.env`.
5. Inicia el backend y el cliente en terminales separadas:

```bash
  cd backend
  npm install
  npm run dev
```

```bash
  cd client
  npm install
  npm run dev
```

El backend comprueba la conexión antes de iniciar. También puedes verificarla en `http://localhost:3000/health`; debe responder con `{"status":true,"database":"connected"}`.

No subas los archivos `.env` ni compartas sus credenciales.

## Authors
Alvaro Riquelme, Paulina González, Dante Vasquez
