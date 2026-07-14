import { useInfiniteScroll } from '@/common/hooks'

type Props = {
  hasNextPage: boolean
  isFetchingNextPage: boolean
  fetchNextPage: () => void
}

export const LoadingTrigger = ({ hasNextPage, isFetchingNextPage, fetchNextPage }: Props) => {
  const { observerRef } = useInfiniteScroll({ hasNextPage, isFetchingNextPage, fetchNextPage })
  return (
    // некоторая высота обязательна
    <div ref={observerRef} style={{ height: '20px' }}>
      {isFetchingNextPage && <div>Loading more tracks...</div>}
    </div>
  )
}
