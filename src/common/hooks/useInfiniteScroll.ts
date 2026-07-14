import { useEffect, useRef } from 'react'

type Options = {
  hasNextPage: boolean
  isFetchingNextPage: boolean
  fetchNextPage: () => void
  rootMargin?: string
  threshold?: number
}

export const useInfiniteScroll = ({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  rootMargin = '100px',
  threshold = 0.1,
}: Options) => {
  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return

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
        rootMargin,
        threshold,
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
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, rootMargin, threshold])

  return { observerRef }
}
