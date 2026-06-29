import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { FetchPlaylistsArgs, PlaylistsResponse } from '@/features/playlists/api/playlistsApi.types'

export const playlistsApi = createApi({
  reducerPath: 'playlistsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    headers: {
      'API-KEY': import.meta.env.VITE_API_KEY,
    },
  }),
  endpoints: (builder) => ({
    fetchPlaylists: builder.query<PlaylistsResponse, FetchPlaylistsArgs>({
      query: (params) => ({
        url: `/playlists`,
        params,
      }),
    }),
  }),
})

export const { useFetchPlaylistsQuery } = playlistsApi
