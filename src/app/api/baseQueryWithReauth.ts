import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { Mutex } from 'async-mutex'
import { baseQuery } from '@/app/api/baseQuery'
import { handleApiError, isTokens } from '@/common/utils'
import { AUTH_KEYS } from '@/common/constants'
import { authApi } from '@/features/auth/api/authApi'

// create a new mutex
const mutex = new Mutex()

/**
 * A custom base query for RTK Query that handles automatic token reauthorization.
 *
 * Intercepts 401 Unauthorized errors and attempts to refresh the access token.
 * It uses an `async-mutex` to ensure that multiple concurrent failing requests
 * do not trigger multiple simultaneous refresh requests (preventing race conditions).
 *
 * - If the refresh is successful, it saves the new tokens and retries the original query.
 * - If the refresh fails (or no refresh token exists), it triggers an automatic logout.
 * - It also conditionally suppresses error notifications for specific endpoints (e.g., `logout`)
 *   to prevent noisy UI toasts when the session is already invalid.
 *
 * @param args - The query arguments (string URL or FetchArgs object).
 * @param api - The RTK Query API object (provides `dispatch`, `getState`, `endpoint`, etc.).
 * @param extraOptions - Extra options passed to the underlying base query.
 * @returns A promise resolving to the query result or a FetchBaseQueryError.
 */
export const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  // wait until the mutex is available without locking it
  await mutex.waitForUnlock()
  let result = await baseQuery(args, api, extraOptions)

  /**
   * 401 Example structure:
   * data: {"message":"Unauthorized", "statusCode":401}
   */
  // Handle Unauthorized (401) errors
  if (result.error && result.error.status === 401) {
    // checking whether the mutex is locked
    if (!mutex.isLocked()) {
      const release = await mutex.acquire()
      try {
        const refreshToken = localStorage.getItem(AUTH_KEYS.refreshToken)
        const refreshResult = await baseQuery(
          {
            method: 'post',
            url: '/auth/refresh',
            body: { refreshToken },
          },
          api,
          extraOptions,
        )
        if (refreshResult.data && isTokens(refreshResult.data)) {
          localStorage.setItem(AUTH_KEYS.refreshToken, refreshResult.data.refreshToken)
          localStorage.setItem(AUTH_KEYS.accessToken, refreshResult.data.accessToken)

          // Retry the initial query with the new token
          result = await baseQuery(args, api, extraOptions)
        } else {
          // Refresh failed or no token: force logout
          api.dispatch(authApi.endpoints.logout.initiate())
        }
      } finally {
        // release must be called once the mutex should be released again.
        release()
      }
    } else {
      // wait until the mutex is available without locking it
      // Another request is already refreshing the token, wait for it to finish
      await mutex.waitForUnlock()
      result = await baseQuery(args, api, extraOptions)
    }
  }

  if (result.error && result.error.status !== 401) {
    /**
     * Suppress error notifications for the `logout` endpoint.
     * When logging out with a null or expired refresh token, the server may return a 400 error.
     * Showing this to the user is unnecessary noise, as the local session is still cleared successfully.
     *
     * {
     *     "errors": [
     *         {
     *             "status": "400",
     *             "code": 5,
     *             "title": "Validation failed",
     *             "detail": "refreshToken must be a string; Received value: null",
     *             "source": {
     *                 "pointer": "/data/attributes/refreshToken"
     *             }
     *         }
     *     ],
     *     "meta": {
     *         "timestamp": "2026-08-12T13:22:38.444Z",
     *         "path": "/api/1.0/auth/logout"
     *     }
     * }
     */
    const shouldHideNotification = api.endpoint === authApi.endpoints.logout.name
    handleApiError(result.error, shouldHideNotification)
  }

  return result
}
