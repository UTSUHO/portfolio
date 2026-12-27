import type { Foldout as FoldoutData } from '@/lib/data/records/types'
import { type Locale, word, local } from '@/lib/locale'

// Each label spans both the artwork and a full-size control. Native radio
// navigation keeps the comparison usable before hydration and with JS off.
export function Foldout({
  lang,
  diagram,
  id
}: {
  lang: Locale
  diagram: FoldoutData
  id: string
}) {
  const { panels } = diagram
  const width = panels.reduce((sum, panel) => sum + panel.width, 0)
  return (
    <fieldset className="foldout">
      <legend>
        {local(
          lang,
          '选择折面查看图稿细节',
          'Choose a panel to inspect the jacket'
        )}
      </legend>
      <div
        className="foldout-grid"
        style={{
          gridTemplateColumns: 'repeat(' + panels.length + ', minmax(0,1fr))'
        }}
      >
        <img src={diagram.src} alt={word(lang, diagram.alt)} loading="lazy" />
        {panels.map(({ title, detail, width: panelWidth }, i) => {
          const offset = panels
            .slice(0, i)
            .reduce((sum, panel) => sum + panel.width, 0)
          const caption = id + '-detail-' + i
          return (
            <label key={i}>
              <input
                name={id + '-panel'}
                type="radio"
                className="sr-only"
                defaultChecked={i === 0}
                value={i + 1}
                aria-label={word(lang, title)}
                aria-describedby={caption}
              />
              <span
                aria-hidden="true"
                className="fold-area"
                style={{
                  width: (panelWidth / width) * 100 + '%',
                  marginInlineStart: (offset / width) * 100 + '%'
                }}
              />
              <span className="fold-name" style={{ gridColumn: i + 1 }}>
                <b aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>
                {word(lang, title)}
              </span>
              <span className="fold-detail" id={caption}>
                {word(lang, detail)}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
