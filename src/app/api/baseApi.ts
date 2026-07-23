import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from '@/app/api/baseQueryWithReauth'

export const baseApi = createApi({
  reducerPath: 'baseApi',
  tagTypes: ['Playlist', 'Auth'],
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  // можно здесь, можно для эндпойнтов по отдельности, но валидацию форм отключать не нужно
  // skipSchemaValidation: import.meta.env.PROD,
  // skipSchemaValidation: import.meta.env.MODE === 'production', - это тоже самое
  // skipSchemaValidation: process.env.NODE_ENV === 'production', - это тоже самое
})
