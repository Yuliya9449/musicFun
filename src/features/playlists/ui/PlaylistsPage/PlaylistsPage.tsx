import styles from './PlaylistsPage.module.css'
import { useFetchPlaylistsQuery } from '@/features/playlists/api/playlistsApi'
import { type ChangeEvent, useState } from 'react'
import { useDebounceValue } from '@/common/hooks'
import { Pagination } from '@/common/components'
import { PlaylistsList } from '@/features/playlists/ui/PlaylistsPage/PlaylistsList/PlaylistsList'

export const PlaylistsPage = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState<string>('')
  const debouncedSearchValue = useDebounceValue(searchValue, 700)

  const [pageSize, setPageSize] = useState(4)

  const { data: playlistsResponse, isLoading: isPlaylistsLoading } = useFetchPlaylistsQuery({
    search: debouncedSearchValue,
    pageNumber: currentPage,
    pageSize,
  })

  const onChangeSearchValueHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
    setCurrentPage(1)
  }

  const changePageSizeHandler = (size: number) => {
    setPageSize(size)
    setCurrentPage(1)
  }

  return (
    <div className={styles.container}>
      <h1>Playlists page</h1>

      <input
        type={'search'}
        placeholder={'Search playlist by title'}
        value={searchValue}
        onChange={onChangeSearchValueHandler}
      />

      <PlaylistsList playlists={playlistsResponse?.data || []} isPlaylistsLoading={isPlaylistsLoading} />
      {!isPlaylistsLoading && playlistsResponse && (
        <Pagination
          currentPage={currentPage}
          totalPages={playlistsResponse?.meta.pagesCount || 1}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          changePageSize={changePageSizeHandler}
        />
      )}
    </div>
  )
}
