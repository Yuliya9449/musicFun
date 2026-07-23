import { baseApi } from '@/app/api/baseApi'
import type { FetchTracksArgs, FetchTracksResponse } from '@/features/tracks/api/tracksApi.types'
import { withZodValidator } from '@/common/utils'
import { fetchTracksResponseSchema } from '@/features/tracks/model/tracks.schemas'

export const tracksApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // ! offset
    //
    // fetchTracks: build.infiniteQuery<FetchTracksResponse, FetchTracksArgs, FetchTracksArgs['pageNumber']>({
    //   infiniteQueryOptions: {
    //     initialPageParam: 1,
    //     getNextPageParam: (lastPage, _allPages, lastPageParam) => {
    //       const currentPageNumber = lastPageParam || lastPage.meta.page
    //       const pagesCount = lastPage.meta.pagesCount || 0
    //       return currentPageNumber < pagesCount ? currentPageNumber + 1 : undefined
    //     },
    //   },
    //   query: ({ queryArg, pageParam }): { url: string; params: FetchTracksArgs } => ({
    //     url: '/playlists/tracks',
    //     params: { ...queryArg, pageNumber: pageParam, paginationType: 'offset', pageSize: 10 },
    //   }),
    //   ...withZodValidator(fetchTracksResponseSchema),
    // }),

    // ! tags
    //
    fetchTracks: build.infiniteQuery<FetchTracksResponse, FetchTracksArgs, FetchTracksArgs['cursor'] | undefined>({
      infiniteQueryOptions: {
        initialPageParam: undefined,
        getNextPageParam: (lastPage) => {
          return lastPage.meta.nextCursor ?? undefined // эта функция обязательно должна вернуть undefined, когда страницы закончились (по документации)
        },
      },
      query: ({ queryArg, pageParam }): { url: string; params: FetchTracksArgs } => ({
        url: '/playlists/tracks',
        params: { ...queryArg, cursor: pageParam, pageSize: 10, paginationType: 'cursor' },
      }),
      ...withZodValidator(fetchTracksResponseSchema),
      // skipSchemaValidation: import.meta.env.PROD,
    }),
  }),
})

export const { useFetchTracksInfiniteQuery } = tracksApi
