// TODO add integration tests for git worker
// send and receive messages

import { startWorker } from './startWorker.ts'

export const testWorker = async ({ execMap }) => {
  const invocations: (readonly unknown[])[] = []
  const rpc = {
    invoke(command: string, ...args: readonly unknown[]) {
      invocations.push([command, ...args])
      if (execMap[command]) {
        return execMap[command](...args)
      }
      throw new Error(`unknown command ${command}`)
    },
  }
  const worker = await startWorker(rpc)
  return {
    execute(command: string, ...args: readonly unknown[]) {
      return worker.execute(command, ...args)
    },
    invocations,
  }
}
