import type { CurrentUserReaction } from '@/common/enums'
import type { Images, Tag, User } from '@/common/types'

// ==========================================
// 1. ПОЛНЫЙ плейлист (для детальной страницы)
// ==========================================
export type PlaylistAttributes = {
  title: string
  description: string
  addedAt: string
  updatedAt: string
  order: number
  user: User
  images: Images
  tags: Tag[]
  likesCount: number
  dislikesCount: number
  currentUserReaction: CurrentUserReaction
  tracksCount: number
  duration: number
}

export type Playlist = {
  id: string
  type: 'playlists'
  attributes: PlaylistAttributes
}

// ==========================================
// 2. КРАТКИЙ плейлист (для списка, без description)
// ==========================================
export type PlaylistSummaryAttributes = Omit<PlaylistAttributes, 'description'>

export type PlaylistSummary = {
  id: string
  type: 'playlists'
  attributes: PlaylistSummaryAttributes
}

// ==========================================
// 3. Ответы API
// ==========================================
// Ответ для GET /playlists (список)
export type PlaylistsResponse = {
  data: PlaylistSummary[] // <-- Сразу видно, что это краткие элементы
  meta: PlaylistMeta
}

// Ответ для GET /playlists/:id (один элемент)
export type PlaylistResponse = {
  data: Playlist // <-- Сразу видно, что это полный элемент
}

// ==========================================
// 4. Остальные типы
// ==========================================
export type PlaylistMeta = {
  totalCount: number
  page: number
  pageSize: number
  pagesCount: number
}

// ==========================================
// 5. Аргументы для API-запросов (Queries & Mutations)
// ==========================================

// Arguments
export type FetchPlaylistsArgs = {
  pageNumber?: number
  pageSize?: number
  search?: string
  sortBy?: 'addedAt' | 'likesCount'
  sortDirection?: 'asc' | 'desc'
  tagsIds?: string[]
  userId?: string
  trackId?: string
  onlyLikedByMe?: boolean
}

// Arguments
export type CreatePlaylistArgs = {
  data: {
    type: 'playlists'
    attributes: { title: string; description: string }
  }
}

// Arguments
export type UpdatePlaylistArgs = {
  data: {
    type: 'playlists'
    attributes: {
      title: string
      description: string | null
      tagIds: string[]
    }
  }
}

export type UpdatePlaylistFormValues = UpdatePlaylistArgs['data']['attributes']
