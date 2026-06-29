import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type {
  CreatePlaylistArgs,
  FetchPlaylistsArgs,
  PlaylistData,
  PlaylistsResponse,
} from '@/features/playlists/api/playlistsApi.types'

export const playlistsApi = createApi({
  reducerPath: 'playlistsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    headers: {
      'API-KEY': import.meta.env.VITE_API_KEY,
    },
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`)
      return headers
    },
  }),
  endpoints: (builder) => ({
    fetchPlaylists: builder.query<PlaylistsResponse, FetchPlaylistsArgs>({
      query: (params) => ({ url: `/playlists`, params }),
    }),
    createPlaylist: builder.mutation<{ data: PlaylistData }, { data: CreatePlaylistArgs }>({
      query: (body) => ({ method: 'post', url: '/playlists', body }),
    }),
  }),
})

export const { useFetchPlaylistsQuery, useCreatePlaylistMutation } = playlistsApi
