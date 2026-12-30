import './globals.css'
import './_shared/shell.css'

export const metadata = {
  title: '页面不存在 · Page not found | Rei Utsuho',
  robots: { index: false }
}
export default function Missing() {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="missing">
        <main>
          <span>REI/OS　·　404</span>
          <h1>没有找到这一页</h1>
          <p lang="en">This page could not be found.</p>
          <nav>
            <a href="/">返回工作室</a>
            <a lang="en" href="/en">
              Open studio in English
            </a>
          </nav>
        </main>
      </body>
    </html>
  )
}
