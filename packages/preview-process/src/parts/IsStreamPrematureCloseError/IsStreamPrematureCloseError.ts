import * as ErrorCodes from '../ErrorCodes/ErrorCodes.ts'

export const isStreamPrematureCloseError = (error: unknown): boolean | null | undefined => {
  if (error === null || error === undefined) {
    return error
  }
  return typeof error === 'object' && 'code' in error && error.code === ErrorCodes.ERR_STREAM_PREMATURE_CLOSE
}
