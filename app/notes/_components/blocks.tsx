import { Fragment } from 'react'
import type { InlineText, NoteBlock, NoteSection } from '@/lib/data/types/notes'

export type Heading = {
  text: string
  level: 2 | 3
  id: string
  alias: string
}

export function headingsFor(sections: NoteSection[]): Heading[] {
  return sections.map(section => {
    const text = section.title[0]
    // Historical links used the localized heading as the fragment.
    const alias = text
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w一-龥-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
    return { id: section.id, text, level: section.level ?? 2, alias }
  })
}

function Inline({ text }: { text: InlineText }) {
  if (typeof text === 'string') return text
  return text.map((part, i) => {
    if (typeof part === 'string') return part
    if ('href' in part)
      return (
        <a key={i} href={part.href} rel="noreferrer">
          {part.label}
        </a>
      )
    return 'strong' in part ? (
      <strong key={i}>{part.strong}</strong>
    ) : (
      <code key={i}>{part.code}</code>
    )
  })
}

function Block({ block }: { block: NoteBlock }) {
  if (typeof block === 'string') return <p>{block}</p>
  switch (block.type) {
    case 'paragraph':
      return (
        <p>
          <Inline text={block.text} />
        </p>
      )
    case 'quote':
      return (
        <blockquote>
          <p>
            <Inline text={block.text} />
          </p>
        </blockquote>
      )
    case 'code':
      return (
        <pre>
          <code
            className={
              block.language ? 'language-' + block.language : undefined
            }
          >
            {block.text}
          </code>
        </pre>
      )
    case 'steps':
    case 'list': {
      const List = block.type === 'steps' ? 'ol' : 'ul'
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      )
    }
    case 'figure':
      return (
        <figure>
          <img
            src={block.src}
            width={block.width}
            height={block.height}
            alt={block.alt}
            loading="lazy"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    default: {
      const unknown: never = block
      throw new Error('Unsupported note block ' + typeof unknown)
    }
  }
}

export function NoteBody({ sections }: { sections: NoteSection[] }) {
  return (
    <div className="note-body">
      {sections.map((section, i) => {
        const Title = section.level === 3 ? 'h3' : 'h2'
        return (
          <Fragment key={section.id}>
            {i > 0 && Title === 'h2' && <hr />}
            <Title data-section="" id={section.id}>
              {section.title[0]}
            </Title>
            {section.zh.map((block, j) => (
              <Block key={j} block={block} />
            ))}
          </Fragment>
        )
      })}
    </div>
  )
}
