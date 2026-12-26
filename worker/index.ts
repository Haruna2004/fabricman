// Fabricman's Worker. Static files come from Workers assets; the Worker runs first only for
// /room/* (see run_worker_first in wrangler.jsonc), which it hands to that room's Durable Object.
import { normalizeCode, ROOM_PATH } from '../src/net/protocol'

export { FabricRoom } from './room'

interface Env {
  ASSETS: Fetcher
  ROOMS: DurableObjectNamespace
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname.startsWith(ROOM_PATH)) {
      const raw = url.pathname.slice(ROOM_PATH.length)
      const code = normalizeCode(raw)
      if (!code || code !== raw) return new Response('Not found', { status: 404 })
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(request)
    }
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
