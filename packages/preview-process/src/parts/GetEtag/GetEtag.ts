import type { Stats } from 'node:fs'
export const getEtag = (fileStat: Pick<Stats, 'ino' | 'mtime' | 'size'>): string => {
  return `W/"${[fileStat.ino, fileStat.size, fileStat.mtime.getTime()].join('-')}"`
}
