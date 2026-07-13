import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'z-kit',
  description: 'A lightweight utility library for JavaScript/TypeScript',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'API', link: '/api/' },
      { text: 'Playground', link: '/playground/' }
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/' },
          { text: 'API Reference', link: '/api/' },
          { text: 'Playground', link: '/playground/' }
        ]
      }
    ]
  }
})
