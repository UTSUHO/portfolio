import type { CSSProperties } from 'react'
import { local, type Locale } from '@/lib/locale'

export default function ReadingProgress({
  lang,
  percent
}: {
  lang: Locale
  percent: number
}) {
  return (
    <div className="reader-axis">
      <div
        className="reading-progress"
        role="progressbar"
        aria-label={local(lang, '当前阅读进度', 'Reading progress')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        style={{ '--read': percent + '%' } as CSSProperties}
      >
        <span className="progress-label">{local(lang, '进度', 'READ')}</span>
        <strong className="progress-value">{percent}%</strong>
        <span className="progress-ruler" aria-hidden="true">
          {[0, 25, 50, 75, 100].map(mark => (
            <i key={mark} style={{ '--mark': mark + '%' } as CSSProperties} />
          ))}
          <span className="progress-fill" />
        </span>
      </div>
    </div>
  )
}
