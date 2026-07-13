import { build } from 'esbuild'

export default function minifyPlugin() {
  return {
    name: 'minify-plugin',
    async writeBundle(options, bundle) {
      const outDir = options.dir || '.'
      
      for (const fileName of Object.keys(bundle)) {
        if (fileName.endsWith('.js') && !fileName.endsWith('.min.js')) {
          const filePath = `${outDir}/${fileName}`
          
          await build({
            entryPoints: [filePath],
            outfile: filePath,
            minify: true,
            allowOverwrite: true,
            bundle: false,
            platform: 'neutral'
          })
        }
      }
    }
  }
}