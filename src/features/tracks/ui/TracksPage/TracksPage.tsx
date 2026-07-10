import styles from './TracksPage.module.css'
import { useFetchTracksInfiniteQuery } from '@/features/tracks/api/tracksApi'

export const TracksPage = () => {
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useFetchTracksInfiniteQuery({})

  const tracks = data?.pages.flatMap((page) => page.data) ?? []

  const loadMoreHandler = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }

  if (!tracks.length) {
    return <div>No tracks found</div>
  }

  return (
    <div>
      <h1>Tracks page</h1>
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
        {!isLoading &&
          (hasNextPage ? (
            <button onClick={loadMoreHandler} disabled={isFetchingNextPage} aria-label={'Load more tracks'}>
              {isFetchingNextPage ? 'Loading' : 'Load more'}
            </button>
          ) : (
            <p>Nothing more to load</p>
          ))}
      </>
    </div>
  )
}
