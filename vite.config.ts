import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true' && owner && repository
const base = isGitHubPagesBuild && repository.toLowerCase() !== `${owner.toLowerCase()}.github.io`
  ? `/${repository}/`
  : '/'

export default defineConfig({
  base,
  build: {
    outDir: 'docs',
  },
  plugins: [react()],
})
