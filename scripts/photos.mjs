import { constants } from 'node:fs'
import { copyFile, mkdir, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const source = process.argv[2]
const root = fileURLToPath(new URL('../public/images/', import.meta.url))
const folders = {
  portrait: 'portrait',
  birthday: 'birthday',
  graduation: 'graduation',
  cultural: 'cultural',
  wedding: 'wedding & engagement',
  'kwaku-woods': 'Kwaku Woods',
}

// An optional source directory imports new photos. Never overwrite a studio original.
for (const [slug, folder] of Object.entries(folders)) {
  const originals = join(root, slug)
  const previews = join(root, 'previews', slug)
  await mkdir(originals, {recursive: true})
  await mkdir(previews, {recursive: true})
  if (source) {
    const input = join(source, folder)
    for (const name of await readdir(input)) {
      const match = name.match(/^image-(\d+)\.jpg$/i)
      if (!match) continue
      try {
        await copyFile(join(input, name), join(originals, match[1] + '.jpg'), constants.COPYFILE_EXCL)
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
      }
    }
  }
  const files = (await readdir(originals)).filter(name => /^\d+\.jpg$/.test(name))
  for (const name of files) {
    const image = sharp(join(originals, name))
    const {width, height} = await image.metadata()
    await image.resize({width: width > height ? 1080 : 640, withoutEnlargement: true})
      .webp({quality: 83}).toFile(join(previews, name.replace('.jpg', '.webp')))
  }
  console.log(folder, files.length)
}
