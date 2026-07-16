/**
 * Type guard to check if an unknown value is an object with a specific string property.
 * Commonly used for error handling (e.g., checking if error has a 'message' property).
 * @template {string} T - The property name type (must be a string)
 * @param {unknown} error - The error object to check
 * @param {T} property - The property name
 * @returns {boolean} True if the error has the property as a string
 */
export const isErrorWithProperty = <T extends string>(error: unknown, property: T): error is Record<T, string> => {
  return (
    typeof error === 'object' &&
    error !== null &&
    property in error &&
    typeof (error as Record<string, unknown>)[property] === 'string'
  )
}

// /**
//  * Type guard to check if an unknown value is an object with a specific property of a given type.
//  */
// export const isErrorWithProperty = <T extends string, V>(
//   obj: unknown,
//   property: T,
//   valueType: 'string' | 'number' | 'boolean' | 'object' | 'function'
// ): obj is Record<T, V> => {
//   return (
//     typeof obj === 'object' &&
//     obj !== null &&
//     property in obj &&
//     typeof (obj as Record<string, unknown>)[property] === valueType
//   )
// }
