import { defineConfig } from 'vite'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                products: resolve(__dirname, 'products.html'),
                contact: resolve(__dirname, 'contact.html'),
                about: resolve(__dirname, 'about.html')
            }
        }
    },
  plugins: [
    tailwindcss()
  ],
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})