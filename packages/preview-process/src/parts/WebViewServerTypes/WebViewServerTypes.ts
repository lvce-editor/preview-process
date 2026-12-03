import type { IncomingMessage, ServerResponse } from 'node:http'

export interface Handler {
  (req: IncomingMessage, res: ServerResponse): Promise<void>
}

export interface WebViewServer {
  handler: Handler | undefined
  readonly isListening: () => boolean
  readonly listen: (port: string, callback: () => void) => void
  readonly off: (event: string, listener: (event: unknown) => void) => void
  readonly on: (event: string, listener: (event: unknown) => void) => void
  readonly setHandler: (handler: Handler) => void
}
