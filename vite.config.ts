import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Charge les variables d'environnement (comme API_KEY définie dans Coolify)
  // Utilisation de '.' au lieu de process.cwd() pour éviter l'erreur "Property 'cwd' does not exist on type 'Process'"
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      // Remplace process.env.API_KEY par sa valeur réelle lors du build
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    },
    server: {
      host: true // Nécessaire pour les environnements Docker/Coolify
    }
  };
});