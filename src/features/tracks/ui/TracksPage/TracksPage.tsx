import { useEffect, useRef } from 'react'
import styles from './TracksPage.module.css'
import { useFetchTracksInfiniteQuery } from '@/features/tracks/api/tracksApi'

export const TracksPage = () => {
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useFetchTracksInfiniteQuery({})

  const tracks = data?.pages.flatMap((page) => page.data) ?? []

  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasNextPage) return

    const loadMoreHandler = () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.length > 0 && entries[0].isIntersecting) {
          loadMoreHandler()
        }
      },
      {
        root: null,
        rootMargin: '100px',
        threshold: 0.1,
      },
    )

    const observable = observerRef.current

    if (observable) {
      observer.observe(observable)
    }

    return () => {
      // observer.disconnect()    так тоже можно
      if (observable) {
        observer.unobserve(observable)
      }
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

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

      {/* <>*/}
      {/* {!isLoading &&*/}
      {/*  (hasNextPage ? (*/}
      {/*    <button onClick={loadMoreHandler} disabled={isFetchingNextPage} aria-label={'Load more tracks'}>*/}
      {/*      {isFetchingNextPage ? 'Loading' : 'Load more'}*/}
      {/*    </button>*/}
      {/*  ) : (*/}
      {/*    <p>Nothing more to load</p>*/}
      {/*  ))}*/}
      {/* </>*/}
    </div>
  )
}
