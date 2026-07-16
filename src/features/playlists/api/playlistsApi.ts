import { baseApi } from '@/app/api/baseApi'
import type {
  CreatePlaylistArgs,
  FetchPlaylistsArgs,
  Playlist,
  PlaylistsResponse,
  UpdatePlaylistArgs,
} from '@/features/playlists/api/playlistsApi.types'
import type { Images } from '@/common/types'

export const playlistsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchPlaylists: builder.query<PlaylistsResponse, FetchPlaylistsArgs>({
      query: (params) => ({ url: `/playlists`, params }),
      providesTags: ['Playlist'],
    }),
    createPlaylist: builder.mutation<{ data: Playlist }, CreatePlaylistArgs>({
      query: (body) => ({ method: 'post', url: '/playlists', body }),
      invalidatesTags: ['Playlist'],
      // TODO
      //  если ошибка, то toast с ошибкой два раза показывается,
      //  потом переделаю так все запросы
      // onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
      //   const result = await queryFulfilled
      //   if (result) {
      //     dispatch(playlistsApi.util.invalidateTags(['Playlist']))
      //   }
      // },
    }),
    deletePlaylist: builder.mutation<void, string>({
      query: (playlistId) => ({ method: 'delete', url: `/playlists/${playlistId}` }),
      invalidatesTags: ['Playlist'],
    }),
    updatePlaylist: builder.mutation<void, { playlistId: string; body: UpdatePlaylistArgs }>({
      query: ({ playlistId, body }) => ({ method: 'put', url: `/playlists/${playlistId}`, body }),
      invalidatesTags: ['Playlist'],
    }),
    uploadPlaylistCover: builder.mutation<Images, { playlistId: string; file: File }>({
      query: ({ playlistId, file }) => {
        const formData = new FormData()
        formData.append('file', file)

        return {
          method: 'post',
          url: `/playlists/${playlistId}/images/main`,
          body: formData,
        }
      },
      invalidatesTags: ['Playlist'],
    }),
    deletePlaylistCover: builder.mutation<void, string>({
      query: (playlistId) => ({ method: 'delete', url: `/playlists/${playlistId}/images/main` }),
      invalidatesTags: ['Playlist'],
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
