export const getPathName = (request: Readonly<{ headers: Readonly<{ host?: string }>; url?: string }>): string => {
  const { pathname } = new URL(request.url || '', `https://${request.headers.host}`)
  return pathname
}

export const getPathName2 = (url: string): string => {
  try {
    const p = new URL(url).pathname
    return p
  } catch {
    return ''
  }
}
