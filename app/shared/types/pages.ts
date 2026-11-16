export type DataPage<T> = {
    items: T[],
    cursorId: string,
    hasMore: boolean
}