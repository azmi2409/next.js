'use client'

export function Item({ data, list }: { data: Uint8Array; list: string[] }) {
  return (
    <p>
      {data.byteLength} bytes, {list.length} entries
    </p>
  )
}
