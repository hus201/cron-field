import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

const reactExternals = ['react', 'react-dom', 'react-dom/client'];

const reactGlobals = {
  react: 'React',
  'react-dom': 'ReactDOM',
  'react-dom/client': 'ReactDOM',
};

export default defineConfig(({ mode }) => {
  if (mode === 'browser') {
    return {
      plugins: [react({ jsxRuntime: 'classic' })],
      define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
      build: {
        outDir: 'dist',
        emptyOutDir: false,
        lib: {
          entry: resolve(__dirname, 'src/browser.ts'),
          name: 'CronField',
          formats: ['iife'],
          fileName: () => 'cron-field.iife.js',
        },
        rollupOptions: {
          external: reactExternals,
          output: {
            globals: reactGlobals,
          },
        },
        sourcemap: true,
      },
    };
  }

  return {
    plugins: [
      react(),
      dts({
        include: ['src'],
        exclude: ['src/**/*.test.*', 'src/browser.ts'],
        rollupTypes: true,
      }),
    ],
    build: {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        name: 'CronField',
        formats: ['es', 'cjs'],
        fileName: (format) => (format === 'es' ? 'index.mjs' : 'index.cjs'),
      },
      rollupOptions: {
        external: ['react', 'react-dom', 'react/jsx-runtime', 'react-datepicker'],
        output: {
          globals: {
            ...reactGlobals,
            'react-datepicker': 'DatePicker',
          },
        },
      },
      sourcemap: true,
    },
  };
});
