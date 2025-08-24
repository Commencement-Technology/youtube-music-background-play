import path from 'node:path'
import { BlobWriter, TextReader, ZipWriter } from '@zip.js/zip.js'
import { findUp } from 'find-up'
import { readFile, writeFile, open } from 'node:fs/promises'
import { Writable } from 'node:stream'
import { $ } from 'zx'

const rootPath = path.dirname((await findUp('package.json'))!)
const json = await import(path.resolve(rootPath, 'package.json'))
const outFile = path.resolve(
  rootPath,
  `.output/youtube-music-background-play-${json.version}-userscript.zip`,
)
const filehandle = await open(outFile, 'w')
const writeStream = filehandle.createWriteStream()
const zipWriter = new ZipWriter(Writable.toWeb(writeStream))
await $`pnpm vite build`
const userscriptContent = await readFile(
  path.resolve(
    rootPath,
    '.output/userscript/youtube-music-background-play.user.js',
  ),
  'utf-8',
)
await zipWriter.add('userscript', new TextReader(userscriptContent))
await zipWriter.close()
