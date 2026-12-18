import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/AnotherTodo/' : '/',
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { environment: 'jsdom', globals: true },
}))
