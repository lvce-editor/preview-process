import type { FirstEvent } from '../FirstEvent/FirstEvent.ts'
import type { WebViewServer } from '../WebViewServerTypes/WebViewServerTypes.ts'

export const getFirstEvent = (
  eventEmitter: Pick<WebViewServer, 'off' | 'on'>,
  eventMap: Readonly<Record<string, number>>,
): Promise<FirstEvent> => {
  const { promise, resolve } = Promise.withResolvers<FirstEvent>()
  const listenerMap: Record<string, (event: unknown) => void> = Object.create(null)
  const cleanup = (value: FirstEvent): void => {
    for (const event of Object.keys(eventMap)) {
      eventEmitter.off(event, listenerMap[event])
    }
    resolve(value)
  }
  for (const [event, type] of Object.entries(eventMap)) {
    const listener = (event: unknown): void => {
      cleanup({
        event,
        type,
      })
    }
    eventEmitter.on(event, listener)
    listenerMap[event] = listener
  }
  return promise
}
