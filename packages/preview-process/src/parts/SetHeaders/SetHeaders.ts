import type { ServerResponse } from 'node:http'
export const setHeaders = (
  response: Readonly<{ setHeader: (...args: Parameters<ServerResponse['setHeader']>) => unknown }>,
  headers: Readonly<Record<string, string | number | readonly string[]>>,
): void => {
  for (const [key, value] of Object.entries(headers)) {
    response.setHeader(key, value)
  }
}
