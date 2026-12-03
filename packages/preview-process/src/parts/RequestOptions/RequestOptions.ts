import type { IncomingHttpHeaders } from 'node:http'
export interface RequestOptions {
  readonly headers: Readonly<IncomingHttpHeaders>
  readonly method: string
  readonly path: string
}
