import { getCollection } from 'astro:content'
import { OGImageRoute } from 'astro-og-canvas'
import { themeConfig } from '../../config'

const collectionEntries = await getCollection('posts')

// Map the array of content collection entries to create an object.
// Converts [{ id: 'post.md', data: { title: 'Example', pubDate: Date } }]
// to { 'post.md': { title: 'Example', pubDate: Date } }
const pages = Object.fromEntries(
  collectionEntries.map(({ id, data }) => [id.replace(/\.(md|mdx)$/, ''), data])
)

const ogFontFamily = 'Adobe Caslon Pro'
const ogFonts = [
  './public/fonts/Adobe/ACaslonPro-Italic.woff2',
  './public/fonts/Adobe/ACaslonPro-Semibold.woff2'
]

console.debug(collectionEntries, pages)

export const { getStaticPaths, GET } = OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: themeConfig.site.title,
    logo: {
      path: 'public/og/og-logo.png',
      size: [80, 80]
    },
    bgGradient: [[255, 255, 255]],
    bgImage: {
      path: 'public/og/og-bg.png',
      fit: 'fill'
    },
    padding: 64,
    font: {
      title: {
        color: [28, 28, 28],
        size: 78,
        style: 'italic',
        families: [ogFontFamily]
      },
      description: {
        color: [180, 180, 180],
        size: 32,
        weight: 'Normal',
        families: [ogFontFamily]
      }
    },
    fonts: ogFonts
  })
})
