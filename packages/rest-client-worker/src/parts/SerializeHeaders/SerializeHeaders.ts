export const serializeHeaders = (headers: Headers): { readonly key: string; readonly value: string }[] => {
  const serialized: { readonly key: string; readonly value: string }[] = []
  headers.forEach((value, key) => {
    serialized.push({ key, value })
  })
  return serialized
}
