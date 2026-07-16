export const trimToMaxLength = (string: string, maxLength = 100) => {
  return string.length > maxLength ? `${string.slice(0, maxLength - 3)}...` : string
}
