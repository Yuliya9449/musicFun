import { useFetchTracksInfiniteQuery } from '@/features/tracks/api/tracksApi'
import { TracksList } from '@/features/tracks/ui/TracksPage/TracksList/TracksList'
import { LoadingTrigger } from '@/features/tracks/ui/TracksPage/LoadingTrigger/LoadingTrigger'

export const TracksPage = () => {
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useFetchTracksInfiniteQuery({})

  const tracks = data?.pages.flatMap((page) => page.data) ?? []

  // TODO loader
  if (isLoading) {
    return <span style={{ fontSize: '30px' }}>Skeleton loader...</span>
  }

  return (
    <div>
      <h1>Tracks page</h1>
      {!isLoading && !tracks.length && <span>No tracks found</span>}

      <TracksList tracks={tracks} />

      {hasNextPage && (
        <LoadingTrigger
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          fetchNextPage={fetchNextPage}
        />
      )}

      {!hasNextPage && tracks.length > 0 && <p>Nothing more to load</p>}
    </div>
  )
}
