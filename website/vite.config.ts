import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: [
        'ride-shortage-tackle.ngrok-free.dev',
        '.ngrok-free.dev',
      ],
      // proxy: {
      //   '/api': {
      //     target: 'http://localhost:4000/api',
      //     changeOrigin: true,
      //     secure: false,
      //     rewrite: (path) => path.replace(/^\/api/, '')
      //   },
      //   '/files': {
      //     target: 'http://localhost:5000',
      //     changeOrigin: true,
      //     secure: false,
      //   },
      //   '/upload': {
      //     target: 'http://localhost:5000',
      //     changeOrigin: true,
      //     secure: false,
      //   }
      // },
    },
    plugins: [react()],
    define: {
      'process.env.BACK_END_API_PATH': JSON.stringify(env.BACK_END_API_PATH),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
