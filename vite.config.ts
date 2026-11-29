import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    rolldownOptions: {
      treeshake: {
        // the package doesn't declare `sideEffects: false`, so without this every icon is bundled
        moduleSideEffects: [{ test: /flowbite-react-icons/, sideEffects: false }],
      },
    },
  },
})
