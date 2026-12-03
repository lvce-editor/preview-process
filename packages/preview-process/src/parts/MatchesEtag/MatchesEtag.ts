import type { RequestOptions } from '../RequestOptions/RequestOptions.ts'
import * as HttpHeader from '../HttpHeader/HttpHeader.ts'

export const matchesEtag = (request: Pick<RequestOptions, 'headers'>, etag: string): boolean => {
  return request.headers[HttpHeader.IfNotMatch] === etag
}
