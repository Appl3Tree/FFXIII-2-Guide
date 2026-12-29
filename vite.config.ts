import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { firebaseAuthOrigin } from './src/lib/firebaseAuthDomain';

const GUIDE_SLUG = 'ff13-2';
const STRICT_SELF_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self';";

// Vite dev HMR injects <style data-vite-dev-id> tags during `serve` only.
const DEV_SELF_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self';";

function buildFirebaseCsp(authOrigin: string, isDev: boolean): string {
  const styleSrc = isDev ? "style-src 'self' 'unsafe-inline'" : "style-src 'self'";
  return `default-src 'self'; script-src 'self' https://apis.google.com/js/api.js https://apis.google.com/_/scs/ https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/; ${styleSrc}; img-src 'self' https://lh3.googleusercontent.com; font-src 'self'; connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com ${authOrigin}; frame-src 'self' ${authOrigin} https://accounts.google.com https://www.google.com/recaptcha/; object-src 'none'; base-uri 'self'; form-action 'self';`;
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const configuredSlug = (env.VITE_GUIDE_SLUG ?? GUIDE_SLUG).trim();
  const safeAuthOrigin = firebaseAuthOrigin(env.VITE_FIREBASE_AUTH_DOMAIN ?? '');
  const firebaseConfigured = Boolean(
    configuredSlug === GUIDE_SLUG &&
      (env.VITE_FIREBASE_API_KEY ?? '').trim() &&
      safeAuthOrigin &&
      (env.VITE_FIREBASE_PROJECT_ID ?? '').trim() &&
      (env.VITE_FIREBASE_APP_ID ?? '').trim(),
  );
  const cspContent = firebaseConfigured
    ? buildFirebaseCsp(safeAuthOrigin, command === 'serve')
    : command === 'serve'
      ? DEV_SELF_CSP
      : STRICT_SELF_CSP;

  return {
    plugins: [
      react(),
      {
        name: 'inject-scoped-firebase-csp',
        transformIndexHtml(html) {
          const pattern = /(<meta\s+http-equiv="Content-Security-Policy"\s+content=")[^"]*("\s*\/>)/;
          if (!pattern.test(html)) {
            throw new Error('Expected Content-Security-Policy meta tag in index.html');
          }
          return html.replace(pattern, `$1${cspContent}$2`);
        },
      },
    ],
    base: '/FFXIII-2-Guide/',
    build: {
      outDir: 'dist',
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
          },
        },
      },
    },
  };
});
