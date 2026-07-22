import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQueryWithReauth } from '@/app/api/baseQueryWithReauth'

export const baseApi = createApi({
  reducerPath: 'baseApi',
  tagTypes: ['Playlist', 'Auth'],
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  skipSchemaValidation: import.meta.env.PROD,
  // skipSchemaValidation: import.meta.env.MODE === 'production', - это тоже самое
  // skipSchemaValidation: process.env.NODE_ENV === 'production', - это для webpack
})
