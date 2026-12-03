import type { Rpc } from '@lvce-editor/rpc'
import {
  ElectronMessagePortRpcClient,
  ElectronUtilityProcessRpcClient,
  NodeForkedProcessRpcClient,
  NodeWorkerRpcClient,
} from '@lvce-editor/rpc'
import * as IpcChildType from '../IpcChildType/IpcChildType.ts'

type RpcFactory = (options: Readonly<Record<string, unknown>>) => Promise<Rpc>

export const getModule = (method: number): RpcFactory => {
  switch (method) {
    case IpcChildType.ElectronMessagePort:
      return ElectronMessagePortRpcClient.create as RpcFactory
    case IpcChildType.ElectronUtilityProcess:
      return ElectronUtilityProcessRpcClient.create as RpcFactory
    case IpcChildType.NodeForkedProcess:
      return NodeForkedProcessRpcClient.create as RpcFactory
    case IpcChildType.NodeWorker:
      return NodeWorkerRpcClient.create as RpcFactory
    default:
      throw new Error('unexpected ipc type')
  }
}
