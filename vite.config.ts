import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const GITHUB_REPO_NAME = 'SBI_Dashboard_Abuyog'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production'
    ? `/${GITHUB_REPO_NAME}/`
    : '/',
}))