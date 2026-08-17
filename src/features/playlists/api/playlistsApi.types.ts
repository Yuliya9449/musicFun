import * as z from 'zod'
import {
  createPlaylistArgsSchema,
  createPlaylistFormSchema,
  createPlaylistResponseSchema,
  fetchPlaylistResponseSchema,
  fetchPlaylistsArgsSchema,
  fetchPlaylistsResponseSchema,
  playlistAttributesSchema,
  playlistMetaSchema,
  playlistSchema,
  playlistSummaryAttributesSchema,
  playlistSummarySchema,
  updatePlaylistArgsSchema,
  uploadPlaylistCoverArgsSchema,
} from '@/features/playlists/model/playlists.schemas'

// ==========================================
// 1. ПОЛНЫЙ плейлист (для детальной страницы)
// ==========================================

export type PlaylistAttributes = z.infer<typeof playlistAttributesSchema>
export type Playlist = z.infer<typeof playlistSchema>

// ==========================================
// 2. КРАТКИЙ плейлист (для списка, без description)
// ==========================================

export type PlaylistSummaryAttributes = z.infer<typeof playlistSummaryAttributesSchema>
export type PlaylistSummary = z.infer<typeof playlistSummarySchema>
// ==========================================
// 3. Ответы API
// ==========================================

export type PlaylistMeta = z.infer<typeof playlistMetaSchema>

/**
 * Ответ для GET /playlists (список плэйлистов)
 */
export type FetchPlaylistsResponse = z.infer<typeof fetchPlaylistsResponseSchema>

/**
 * Ответ для GET /playlists/:id (один плэйлист)
 */
export type FetchPlaylistResponse = z.infer<typeof fetchPlaylistResponseSchema>

export type CreatePlaylistResponse = z.infer<typeof createPlaylistResponseSchema>

// ==========================================
// 4. Аргументы для API-запросов (Queries & Mutations)
// ==========================================

export type FetchPlaylistsArgs = z.infer<typeof fetchPlaylistsArgsSchema>
export type CreatePlaylistArgs = z.infer<typeof createPlaylistArgsSchema>
export type CreatePlaylistFormValues = z.infer<typeof createPlaylistFormSchema>
export type UpdatePlaylistArgs = z.infer<typeof updatePlaylistArgsSchema>
export type UpdatePlaylistFormValues = UpdatePlaylistArgs['data']['attributes']
export type UploadPlaylistCoverArgs = z.infer<typeof uploadPlaylistCoverArgsSchema>

// ==========================================
// 5. WebSocket Events
// ==========================================

export type PlaylistCreatedEvent = {
  type: 'tracks.playlist-created'
  payload: {
    data: Playlist
  }
}

export type PlaylistUpdatedEvent = {
  type: 'tracks.playlist-updated'
  payload: {
    data: Playlist
  }
}
