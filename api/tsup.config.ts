import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['./src'],
  format: 'esm',
  target: 'node20',
  platform: 'node',
  outDir: 'dist',
  clean: true,
})
