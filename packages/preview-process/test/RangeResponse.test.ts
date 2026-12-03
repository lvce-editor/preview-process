import { expect, test } from '@jest/globals'
import { Readable } from 'node:stream'
import * as HttpStatusCode from '../src/parts/HttpStatusCode/HttpStatusCode.ts'
import { RangeResponse } from '../src/parts/Responses/RangeResponse.ts'

test('RangeResponse - creates response with correct headers', async () => {
  const mockStream = Readable.from([])

  const response = new RangeResponse(mockStream, 0, 100, 1000)
  expect(response.status).toBe(HttpStatusCode.PartialContent)
  expect(response.headers.get('Content-Range')).toBe('bytes 0-100/1000')
  expect(response.headers.get('Content-Length')).toBe('101')
  expect(response.headers.get('Accept-Ranges')).toBe('bytes')
})
