import { baseApi } from '@/app/api/baseApi'
import type {
  CreatePlaylistArgs,
  FetchPlaylistsArgs,
  FetchPlaylistsResponse,
  PlaylistCreatedEvent,
  PlaylistUpdatedEvent,
  UpdatePlaylistArgs,
  UploadPlaylistCoverArgs,
} from '@/features/playlists/api/playlistsApi.types'
import {
  createPlaylistResponseSchema,
  fetchPlaylistsResponseSchema,
} from '@/features/playlists/model/playlists.schemas'
import { withZodValidator } from '@/common/utils'
import { imagesSchema } from '@/common/schemas'
import { SOCKET_EVENTS } from '@/common/enums'
import { subscribeToEvent } from '@/common/socket/socket'

/**
 * Applies an optimistic update to the RTK Query cache with automatic rollback on error.
 *
 * Encapsulates repetitive mutation logic: finding active queries in the cache,
 * safely mutating data via Immer, and rolling back changes via `.undo()` if the request fails.
 *
 * @param lifecycleApi - The RTK Query mutation lifecycle API object containing
 * `getState`, `dispatch`, and `queryFulfilled`.
 * @param updateDraft - A callback function that captures the necessary data via closures from the outer scope and mutates the cache draft.
 * It operates via Immer, allowing direct mutations.
 * @returns A promise that resolves upon a successful server response.
 * In case of a network/server error, it automatically rolls back the optimistic changes.
 */
const applyOptimisticUpdate = async (
  { getState, dispatch, queryFulfilled }: any,
  updateDraft: (draft: FetchPlaylistsResponse) => void,
) => {
  const cachedArgs = playlistsApi.util.selectCachedArgsForQuery(getState(), 'fetchPlaylists')
  if (!cachedArgs.length) return

  const patchResults = cachedArgs.map((args) =>
    dispatch(playlistsApi.util.updateQueryData('fetchPlaylists', args, updateDraft)),
  )

  try {
    await queryFulfilled
  } catch {
    patchResults.forEach((p) => p.undo())
  }
}

export const playlistsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchPlaylists: builder.query({
      query: (params: FetchPlaylistsArgs) => ({ url: `/playlists`, params }),
      ...withZodValidator(fetchPlaylistsResponseSchema),
      providesTags: ['Playlist'],
      keepUnusedDataFor: 0, // 👈 очистка сразу после размонтирования
      onCacheEntryAdded: async (_arg, { cacheDataLoaded, cacheEntryRemoved, updateCachedData, dispatch }) => {
        // Ждем разрешения начального запроса перед продолжением
        await cacheDataLoaded

        const unsubscribes = [
          subscribeToEvent<PlaylistCreatedEvent>(SOCKET_EVENTS.PLAYLIST_CREATED, (_msg) => {
            dispatch(playlistsApi.util.invalidateTags(['Playlist']))
            // const newPlaylist = msg.payload.data
            // updateCachedData((state) => {
            //   state.data.pop()
            //   state.data.unshift(newPlaylist)
            //   state.meta.totalCount = state.meta.totalCount + 1
            //   state.meta.pagesCount = Math.ceil(state.meta.totalCount / state.meta.pageSize)
            // })
          }),
          subscribeToEvent<PlaylistUpdatedEvent>(SOCKET_EVENTS.PLAYLIST_UPDATED, (msg) => {
            const updatedPlaylist = msg.payload.data
            updateCachedData((state) => {
              const playlist = state.data.find((p) => p.id === updatedPlaylist.id)
              if (playlist) {
                Object.assign(playlist, updatedPlaylist)
              }
            })
          }),
        ]

        await cacheEntryRemoved
        unsubscribes.forEach((unsubscribe) => unsubscribe())
      },
    }),
    createPlaylist: builder.mutation({
      query: (body: CreatePlaylistArgs) => ({ method: 'post', url: '/playlists', body }),
      ...withZodValidator(createPlaylistResponseSchema),
      invalidatesTags: (_result, error) => (error ? [] : ['Playlist']),
    }),
    deletePlaylist: builder.mutation<void, string>({
      query: (playlistId) => ({ method: 'delete', url: `/playlists/${playlistId}` }),
      invalidatesTags: (_result, error) => (error ? [] : ['Playlist']),
      onQueryStarted: (playlistId, mutationLifeCycleApi) => {
        return applyOptimisticUpdate(mutationLifeCycleApi, (draft: FetchPlaylistsResponse) => {
          const index = draft.data.findIndex((p) => p.id === playlistId)
          if (index !== -1) {
            draft.data.splice(index, 1)
          }
        })
      },
    }),
    updatePlaylist: builder.mutation<void, { playlistId: string; body: UpdatePlaylistArgs }>({
      query: ({ playlistId, body }) => ({ method: 'put', url: `/playlists/${playlistId}`, body }),
      invalidatesTags: (_result, error) => (error ? [] : ['Playlist']),

      onQueryStarted: ({ playlistId, body }, mutationLifeCycleApi) => {
        return applyOptimisticUpdate(mutationLifeCycleApi, (draft) => {
          const index = draft.data.findIndex((playlist) => playlist.id === playlistId)
          if (index !== -1) {
            draft.data[index].attributes = {
              ...draft.data[index].attributes,
              ...body.data.attributes,
            }
          }
        })
      },
    }),
    uploadPlaylistCover: builder.mutation({
      query: ({ playlistId, file }: UploadPlaylistCoverArgs) => {
        const formData = new FormData()
        formData.append('file', file)
        return { method: 'post', url: `/playlists/${playlistId}/images/main`, body: formData }
      },
      ...withZodValidator(imagesSchema),
      invalidatesTags: (_result, error) => (error ? [] : ['Playlist']),
      onQueryStarted: ({ playlistId, file }, mutationLifeCycleApi) => {
        const localImageUrl = URL.createObjectURL(file)
        return applyOptimisticUpdate(mutationLifeCycleApi, (draft) => {
          const playlist = draft.data.find((p) => p.id === playlistId)
          if (playlist) {
            playlist.attributes.images.main = [
              {
                type: 'original',
                width: 100, // заглушка
                height: 100, // заглушка
                fileSize: file.size,
                url: localImageUrl,
              },
            ]
          }
        })
      },
    }),
    deletePlaylistCover: builder.mutation<void, string>({
      query: (playlistId) => ({ method: 'delete', url: `/playlists/${playlistId}/images/main` }),
      invalidatesTags: (_result, error) => (error ? [] : ['Playlist']),
      onQueryStarted: (playlistId, mutationLifeCycleApi) => {
        return applyOptimisticUpdate(mutationLifeCycleApi, (draft) => {
          const playlist = draft.data.find((playlist) => playlist.id === playlistId)
          if (playlist) {
            playlist.attributes.images.main = []
          }
        })
      },
    }),
  }),
})

export const {
  useFetchPlaylistsQuery,
  useCreatePlaylistMutation,
  useDeletePlaylistMutation,
  useUpdatePlaylistMutation,
  useUploadPlaylistCoverMutation,
  useDeletePlaylistCoverMutation,
} = playlistsApi
