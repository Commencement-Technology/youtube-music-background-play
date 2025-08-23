import { nonStop } from '@/lib/nonStop'

export default defineContentScript({
  matches: ['https://music.youtube.com/*'],
  runAt: 'document_start',
  main: nonStop,
})
