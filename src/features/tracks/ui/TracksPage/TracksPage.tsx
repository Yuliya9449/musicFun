import styles from './TracksPage.module.css'
import { useFetchTracksInfiniteQuery } from '@/features/tracks/api/tracksApi'
import { useInfiniteScroll } from '@/common/hooks'

export const TracksPage = () => {
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useFetchTracksInfiniteQuery({})

  const tracks = data?.pages.flatMap((page) => page.data) ?? []

  const { observerRef } = useInfiniteScroll({ hasNextPage, isFetchingNextPage, fetchNextPage })

  return (
    <div>
      <h1>Tracks page</h1>
      {!isLoading && !tracks.length && <span>No tracks found</span>}
      <div className={styles.list}>
        {tracks.map((track) => {
          const { title, user, attachments } = track.attributes

          return (
            <div key={track.id} className={styles.item}>
              <div>
                <p>Title: {title}</p>
                <p>Name: {user.name}</p>
              </div>
              {attachments.length ? <audio controls src={attachments[0].url} /> : 'no file'}
            </div>
          )
        })}
      </div>

      <>
        {hasNextPage && (
          // некоторая высота обязательна
          <div ref={observerRef} style={{ height: '20px' }}>
            {isFetchingNextPage && <div>Loading more tracks...</div>}
          </div>
        )}

        {!hasNextPage && tracks.length > 0 && <p>Nothing more to load</p>}
      </>
    </div>
  )
}
