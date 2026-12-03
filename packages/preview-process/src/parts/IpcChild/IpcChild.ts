import type { Rpc } from '@lvce-editor/rpc'
import * as IpcChildModule from '../IpcChildModule/IpcChildModule.ts'

export const listen = async ({ method, ...params }: { method: number; [key: string]: unknown }): Promise<Rpc> => {
  const fn = IpcChildModule.getModule(method)
  const rpc = await fn(params)
  return rpc
}
