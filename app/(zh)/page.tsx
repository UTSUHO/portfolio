import Studio from '@/app/_studio/Studio'
import { homeTitle, meta } from '@/lib/metadata'

export const metadata = meta('zh', '/', homeTitle)
export default function Home() {
  return <Studio lang="zh" />
}
