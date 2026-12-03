import { expect, test } from '@jest/globals'
import * as GetPathName from '../src/parts/GetPathName/GetPathName.ts'

test.each([
  ['/test/path', '/test/path'],
  ['/test/path?query=value', '/test/path'],
  ['/test/path#section', '/test/path'],
  ['', '/'],
  [undefined, '/'],
])('resolves the pathname from %s', (url, expected) => {
  const request = { headers: { host: 'localhost:3000' }, url }
  expect(GetPathName.getPathName(request)).toBe(expected)
})
