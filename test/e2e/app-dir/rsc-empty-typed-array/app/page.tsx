import { connection } from 'next/server'
import { Item } from './item'

export default async function Page() {
  await connection()
  return (
    <Item
      data={new Uint8Array(0)}
      list={Array.from({ length: 40 }, () => 'x'.repeat(40))}
    />
  )
}
