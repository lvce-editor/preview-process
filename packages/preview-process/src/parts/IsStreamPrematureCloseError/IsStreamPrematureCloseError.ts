import * as ErrorCodes from '../ErrorCodes/ErrorCodes.ts'

export const isStreamPrematureCloseError = (error: unknown): boolean => {
  return !!error && typeof error === 'object' && 'code' in error && error.code === ErrorCodes.ERR_STREAM_PREMATURE_CLOSE
}
