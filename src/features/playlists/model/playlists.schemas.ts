import * as z from 'zod'
import { currentUserReactionSchema, imagesSchema, tagSchema, userSchema } from '@/common/schemas'

// ==========================================
// 1. ПОЛНЫЙ плейлист (для детальной страницы)
// ==========================================
export const playlistAttributesSchema = z.object({
  // title: z.string().min(1, 'Title is required'),
  title: z.string(),
  description: z.string(),
  addedAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  order: z.int(),
  user: userSchema,
  images: imagesSchema,
  tags: z.array(tagSchema),
  likesCount: z.int().nonnegative(),
  dislikesCount: z.int().nonnegative(),
  currentUserReaction: currentUserReactionSchema,
  tracksCount: z.int().nonnegative(),
  duration: z.int().nonnegative(),
})

export const playlistSchema = z.object({
  id: z.string(),
  type: z.literal('playlists'),
  attributes: playlistAttributesSchema,
})

// ==========================================
// 2. КРАТКИЙ плейлист (для списка, без description)
// ==========================================
export const playlistSummaryAttributesSchema = playlistAttributesSchema.omit({
  description: true,
})

export const playlistSummarySchema = z.object({
  id: z.string(),
  type: z.literal('playlists'),
  attributes: playlistSummaryAttributesSchema,
})

// ==========================================
// 3. Ответы API
// ==========================================

export const playlistMetaSchema = z.object({
  totalCount: z.int().positive(),
  page: z.int().positive(),
  pageSize: z.int().positive(),
  pagesCount: z.int().positive(),
})

/**
 * Ответ для GET /playlists (список)
 */
export const fetchPlaylistsResponseSchema = z.object({
  data: z.array(playlistSummarySchema), // краткие элементы
  meta: playlistMetaSchema,
})

/**
 * Ответ для GET /playlists/:id (один элемент)
 */
export const fetchPlaylistResponseSchema = z.object({
  data: playlistSchema, // <-- полный элемент
})

export const createPlaylistResponseSchema = z.object({
  data: playlistSummarySchema,
})

// ==========================================
// 4. Аргументы для API-запросов (Queries & Mutations)
// ==========================================

export const fetchPlaylistsArgsSchema = z.object({
  pageNumber: z.int().positive().optional(),
  pageSize: z.int().positive().optional(),
  search: z.string().optional(),
  sortBy: z.literal(['addedAt', 'likesCount']).optional(),
  sortDirection: z.literal(['asc', 'desc']).optional(),
  tagsIds: z.array(z.string()).optional(),
  userId: z.string().optional(),
  trackId: z.string().optional(),
  onlyLikedByMe: z.boolean().optional(),
})

// для формы
export const createPlaylistFormSchema = z.object({
  title: z
    .string()
    .min(1, 'The title length must be more than 1 character')
    .max(100, 'The title length must be less than 100 characters'),
  description: z
    .string()
    .max(1000, 'The description length must be less than 1000 characters.')
    .transform((val) => (val === '' ? null : val))
    .nullable(),
})

export const createPlaylistArgsSchema = z.object({
  data: z.object({
    type: z.literal('playlists'),
    attributes: createPlaylistFormSchema,
  }),
})

export const updatePlaylistArgsSchema = z.object({
  data: z.object({
    type: z.literal('playlists'),
    attributes: z.object({
      title: z
        .string()
        .min(1, 'The title length must be more than 1 character')
        .max(100, 'The title length must be less than 100 characters'),
      description: z.string().max(1000, 'The description length must be less than 1000 characters.').nullable(),
      tagIds: z.array(z.string()),
    }),
  }),
})

export const uploadPlaylistCoverArgsSchema = z.object({
  playlistId: z.string(),
  file: z.file(),
})
