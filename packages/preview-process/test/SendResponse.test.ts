import type { ServerResponse } from 'node:http'
import { expect, jest, test } from '@jest/globals'
import { Readable, Writable } from 'node:stream'
import * as HttpStatusCode from '../src/parts/HttpStatusCode/HttpStatusCode.ts'
import * as SendResponse from '../src/parts/SendResponse/SendResponse.ts'

class MockServerResponse extends Writable {
  statusCode = 200
  headersSent = false
  finalChunk: string | undefined
  #headers = new Map()
  chunks: Buffer[] = []

  constructor() {
    super()
    this.on('finish', () => {
      this.emit('end')
    })
  }

  getHeader(name: string): string {
    if (name === 'Content-Type') {
      return this.#headers.get('content-type')
    }
    return this.#headers.get(name)
  }

  setHeader(name: string, value: string): void {
    this.#headers.set(name, value)
  }

  _write(chunk: Buffer, encoding: string, callback: (error?: Error) => void): void {
    this.chunks.push(chunk)
    callback()
  }

  end(chunk?: unknown, encoding?: BufferEncoding | (() => void), callback?: () => void): this {
    if (typeof chunk === 'string') {
      this.finalChunk = chunk
    }
    if (typeof encoding === 'string') {
      return super.end(chunk, encoding, callback)
    }
    return super.end(chunk, encoding)
  }

  getContent(): string {
    return Buffer.concat(this.chunks).toString()
  }
}

const createMockResponse = (): MockServerResponse => {
  return new MockServerResponse()
}

const sendResponse = (response: MockServerResponse, result: Response): Promise<void> => {
  return SendResponse.sendResponse(response as unknown as ServerResponse, result)
}

const createMockReadableStream = (content: string): Readable =>
  new Readable({
    read(): void {
      this.push(content)
      this.push(null)
    },
  })

test('sendResponse - handles successful response with body', async () => {
  const mockResponse = createMockResponse()
  const mockStream = createMockReadableStream('test content')
  const result = new Response(mockStream, {
    headers: {
      'Content-Type': 'text/plain',
    },
    status: HttpStatusCode.Ok,
  })

  await sendResponse(mockResponse, result)
  expect(mockResponse.statusCode).toBe(HttpStatusCode.Ok)
  expect(mockResponse.getHeader('Content-Type')).toBe('text/plain')
  expect(mockResponse.getContent()).toBe('test content')
})

// eslint-disable-next-line jest/no-disabled-tests
test.skip('sendResponse - handles response without body', async () => {
  const mockResponse = createMockResponse()
  const result = new Response(null, {
    headers: {
      ETag: '"123"',
    },
    status: HttpStatusCode.NotModified,
  })
  await sendResponse(mockResponse, result)
  expect(mockResponse.statusCode).toBe(HttpStatusCode.NotModified)
  expect(mockResponse.getHeader('ETag')).toBe('"123"')
  expect(mockResponse.getContent()).toBe('')
})

test('sendResponse - handles ENOENT error', async () => {
  const mockResponse = createMockResponse()
  const error = Object.assign(new Error('ENOENT'), { code: 'ENOENT' })
  const mockStream = createMockReadableStream('')
  const result = new Response(mockStream)
  const promise = sendResponse(mockResponse, result)
  mockStream.destroy(error)
  await promise
  expect(mockResponse.statusCode).toBe(HttpStatusCode.NotFound)
  expect(mockResponse.finalChunk).toBe('Not Found')
})

test('sendResponse - handles stream premature close', async () => {
  const mockResponse = createMockResponse()
  const error = Object.assign(new Error('premature close'), { code: 'ERR_STREAM_PREMATURE_CLOSE' })
  const mockStream = createMockReadableStream('')

  const result = new Response(mockStream)
  const promise = sendResponse(mockResponse, result)
  mockStream.destroy(error)
  await promise
  expect(mockResponse.statusCode).toBe(HttpStatusCode.Ok)
})

test('sendResponse - handles other errors', async () => {
  const mockResponse = createMockResponse()
  const error = new Error('Unknown error')
  const mockStream = createMockReadableStream('')
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {})

  const result = new Response(mockStream)
  const promise = sendResponse(mockResponse, result)
  mockStream.destroy(error)
  await promise
  expect(mockResponse.statusCode).toBe(HttpStatusCode.ServerError)
  expect(mockResponse.finalChunk).toBe('Internal Server Error')
  expect(spy).toHaveBeenCalledWith('[preview-process] Error: Unknown error')
})

test('sendResponse - does not modify headers if already sent', async () => {
  const mockResponse = createMockResponse()
  mockResponse.headersSent = true
  const error = new Error('Unknown error')
  const mockStream = createMockReadableStream('')

  const result = new Response(mockStream)
  const promise = sendResponse(mockResponse, result)
  mockStream.destroy(error)
  await promise
  expect(mockResponse.statusCode).toBe(200)
})
