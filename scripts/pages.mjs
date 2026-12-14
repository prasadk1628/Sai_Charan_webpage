import { copyFile, mkdir } from 'node:fs/promises'

// GitHub Pages serves directory indexes on direct visits and refreshes.
// Keep these paths in sync with the routes in src/App.tsx.
for (const route of ['about', 'services', 'booking', 'faq']) {
  await mkdir(`dist/${route}`, { recursive: true })
  await copyFile('dist/index.html', `dist/${route}/index.html`)
}

// Let React Router render the existing NotFound page for unknown URLs.
await copyFile('dist/index.html', 'dist/404.html')
