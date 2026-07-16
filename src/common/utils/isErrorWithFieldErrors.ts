/**
 * Type guard to check if an error contains validation errors for a specific field.
 * Commonly used for handling API validation errors.
 *
 * Example structure:
 * error: { "errors": [
 *     {
 *      "status": "403",
 *      "code": 4,
 *      "title": "Playlist belongs to another user",
 *      "detail": "Playlist belongs to another user"
 *     }
 *   ]
 * }
 *
 * @template {string} T - The field name type (e.g., 'title', 'detail')
 * @param {unknown} error - The error object to check
 * @param {T} field - The field name to look for in the errors array
 * @returns {boolean} True if the error contains validation errors for the specified field
 */
export const isErrorWithFieldErrors = <T extends string>(
  error: unknown,
  field: T,
): error is { errors: Record<T, string>[] } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'errors' in error &&
    Array.isArray(error.errors) &&
    error.errors.length > 0 &&
    typeof error.errors[0] === 'object' &&
    error.errors[0] !== null &&
    field in error.errors[0] &&
    typeof error.errors[0][field] === 'string'
  )
}

// export const isErrorWithDetailArray = (error: unknown): error is { errors: { detail: string }[] } => {
//   return (
//     typeof error === 'object' &&
//     error !== null &&
//     'errors' in error &&
//     Array.isArray(error.errors) &&
//     error.errors.length > 0 &&
//     typeof error.errors[0] === 'object' &&
//     error.errors[0] !== null &&
//     'detail' in error.errors[0] &&
//     typeof error.errors[0].detail === 'string'
//   )
// }
