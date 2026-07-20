import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import { errorToast, isErrorWithFieldErrors, isErrorWithProperty, trimToMaxLength } from '@/common/utils'

export const handleApiError = (error: FetchBaseQueryError) => {
  switch (error.status) {
    case 'FETCH_ERROR':
    case 'PARSING_ERROR':
    case 'CUSTOM_ERROR':
    case 'TIMEOUT_ERROR': {
      errorToast({ message: error.error })
      break
    }
    case 404: {
      /**
       * 404 Example structure:
       *    data:{
       *      "message": "ENOENT: no such file or directory, stat '/home/node/dist/spotifun/dist/apps/...'",
       *        "error": "Not Found",
       *        "statusCode": 404
       *    }
       */
      if (isErrorWithProperty(error.data, 'error')) {
        errorToast({ message: error.data.error })
      } else if (isErrorWithProperty(error.data, 'message')) {
        errorToast({ message: error.data.message })
      } else {
        errorToast({ message: JSON.stringify(error.data) })
      }
      break
    }
    /**
     * 401 Example structure:
     * data: {"message":"Unauthorized", "statusCode":401}
     */
    // Unauthorized
    case 401:
    case 429: {
      /**
       * 429 Example structure:
       *    data: {
       *        "statusCode":429,
       *        "message":"API key is invalid or not passed. (code=1) "
       *    }
       */
      // API key Error
      if (isErrorWithProperty(error.data, 'error')) {
        errorToast({ message: error.data.error })
      } else if (isErrorWithProperty(error.data, 'message')) {
        errorToast({ message: error.data.message })
      } else {
        errorToast({ message: JSON.stringify(error.data) })
      }
      break
    }
    /**
     * 403 Example structure:
     *           data: {
     *             "errors": [
     *               {
     *                 "status": "403",
     *                 "code": 4,
     *                 "title": "Playlist belongs to another user",
     *                 "detail": "Playlist belongs to another user"
     *               }
     *             ],
     *               "meta": {
     *               "timestamp": "2026-08-06T17:57:15.946Z",
     *                 "path": "/api/1.0/playlists/e727d0f6-3adf-4257-ac47-b6aa0635b8c0"
     *             }
     *           }
     */
    // Forbidden error
    case 403:
    case 400: {
      /**
       * 400 Example structure:
       * {
       *     "errors": [
       *         {
       *             "status": "400",
       *             "code": 5,
       *             "title": "Validation failed",
       *             "detail": "title must be shorter than or equal to 100 characters; Received value: "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
       *             "source": {
       *                 "pointer": "/data/attributes/title"
       *             }
       *         }
       *     ],
       *     "meta": {
       *         "timestamp": "2026-08-06T21:23:23.909Z",
       *         "path": "/api/1.0/playlists"
       *     }
       * }
       */
      // Bad request (например слишком длинный title)
      if (isErrorWithProperty(error.data, 'error')) {
        errorToast({ message: error.data.error })
      } else if (isErrorWithFieldErrors(error.data, 'detail')) {
        errorToast({ message: trimToMaxLength(error.data.errors[0].detail) })
      } else {
        errorToast({ message: JSON.stringify(error.data) })
      }
      break
    }

    default: {
      if (typeof error.status === 'number' && error.status >= 500 && error.status <= 599) {
        errorToast({ message: 'Server error occurred. Please try again later.', error })
      } else {
        errorToast({ message: 'Some error occurred' })
      }
    }
  }
}
