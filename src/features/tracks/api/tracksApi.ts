import { baseApi } from '@/app/api/baseApi'
import type { FetchTracksArgs, FetchTracksResponse } from '@/features/tracks/api/tracksApi.types'

export const tracksApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    fetchTracks: build.infiniteQuery<FetchTracksResponse, FetchTracksArgs, FetchTracksArgs['cursor'] | undefined>({
      infiniteQueryOptions: {
        initialPageParam: undefined,
        getNextPageParam: (lastPage) => {
          return lastPage.meta.nextCursor ?? undefined // эта функция должна вернуть обязательно undefined (по документации)
        },
      },
      query: ({ queryArg, pageParam }): { url: string; params: FetchTracksArgs } => {
        return {
          url: '/playlists/tracks',
          params: { ...queryArg, cursor: pageParam, pageSize: 10, paginationType: 'cursor' },
        }
      },
    }),
  }),
})

export const { useFetchTracksInfiniteQuery } = tracksApi
