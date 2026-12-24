/**
 * Module-level endpoints for the Solar Network drive (attachment bytes and
 * metadata) and the sticker lookup service. Every media and markdown helper
 * reads these, so one `configureIsland()` call per app points the library at
 * the right fleet deployment.
 */
export interface IslandConfig {
  /** Origin serving `GET /drive/files/{id}` and `GET /drive/files/{id}/info`. */
  driveBaseUrl: string
  /** Origin serving the sticker lookup route (`/sphere/stickers/lookup/...`). */
  stickerBaseUrl: string
}

const DEFAULT_CONFIG: IslandConfig = {
  driveBaseUrl: 'https://api.solian.app',
  stickerBaseUrl: 'https://api.solian.app',
}

let current: IslandConfig = { ...DEFAULT_CONFIG }

/** Point the library's drive and sticker helpers at a fleet deployment. */
export function configureIsland(config: Partial<IslandConfig>): IslandConfig {
  current = { ...current, ...config }
  return { ...current }
}

/** The active configuration; callers must treat it as read-only. */
export function getIslandConfig(): IslandConfig {
  return { ...current }
}
