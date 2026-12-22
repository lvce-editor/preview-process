import { expect, test } from '@jest/globals'
import * as GetInfoAndPath from '../src/parts/GetInfoAndPath/GetInfoAndPath.ts'
import * as SetInfo2 from '../src/parts/SetInfo2/SetInfo2.ts'

test.each([
  ['http://localhost:3000/xyz', '/index.html'],
  ['http://localhost:3000/xyz/', '/index.html'],
  ['http://localhost:3000/xyz/media/index.js', '/media/index.js'],
])('resolves the webview and path for %s', (url, pathName) => {
  const info = {
    contentSecurityPolicy: '',
    iframeContent: '<h1>test</h1>',
    webViewId: 'xyz',
    webViewRoot: '/test/root',
  }
  SetInfo2.setInfo2(info)
  expect(GetInfoAndPath.getInfoAndPath(url)).toStrictEqual({ info, pathName })
})

test('getInfoAndPath - unknown webview', () => {
  const result = GetInfoAndPath.getInfoAndPath('http://localhost:3000/unknown/test.js')
  expect(result).toBeUndefined()
})

test('getInfoAndPath - invalid url', () => {
  const result = GetInfoAndPath.getInfoAndPath('invalid-url')
  expect(result).toBeUndefined()
})
