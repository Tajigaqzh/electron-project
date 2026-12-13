import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import electron from 'vite-plugin-electron/simple'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const root = fileURLToPath(new URL('.', import.meta.url))
  const { ELECTRON_MIRROR } = loadEnv(mode, root, 'ELECTRON_MIRROR')

  if (ELECTRON_MIRROR) {
    process.env.ELECTRON_MIRROR ??= ELECTRON_MIRROR
  }

  return {
    base: './',
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [
      react(),

      babel({ presets: [reactCompilerPreset()] }),

      electron({
        main: {
          // Shortcut of `build.lib.entry`
          entry: 'electron/main.ts',
        },
        preload: {
          // Shortcut of `build.rolldownOptions.input` (`build.rollupOptions.input` on Vite < 8)
          input: 'electron/preload.ts',
          vite: {
            build: {
              rolldownOptions: {
                output: { entryFileNames: '[name].cjs' },
              },
            },
          },
        },
        // Optional: Use Node.js API in the Renderer process
        renderer: {},
      }),
    ],
  }
})
