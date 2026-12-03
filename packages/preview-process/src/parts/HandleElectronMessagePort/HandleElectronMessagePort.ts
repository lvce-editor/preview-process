import { ElectronMessagePortRpcClient } from '@lvce-editor/rpc'
import * as WebViewProtocol from '../WebViewProtocol/WebViewProtocol.ts'

const commandMap = {
  'WebViewProtocol.getResponse': WebViewProtocol.getResponse,
}

export const handleElectronMessagePort = async (
  messagePort: Parameters<typeof ElectronMessagePortRpcClient.create>[0]['messagePort'],
): Promise<void> => {
  await ElectronMessagePortRpcClient.create({
    commandMap,
    messagePort,
  })
}
