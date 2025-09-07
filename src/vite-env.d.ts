/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_URL_APP: string;
  readonly VITE_URL_APP_API: string;
  // Agrega otras variables de entorno si las necesitas.
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

