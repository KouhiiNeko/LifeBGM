import { buildMusicSearchLinks } from '../utils/musicSearchLinks.js'

export default function MusicSearchPanel({ compact = false, searchKeywords }) {
  const links = buildMusicSearchLinks(searchKeywords)

  if (links.length === 0) return null

  return (
    <section className={`music-search-panel ${compact ? 'is-compact' : 'ai-result-section sm:col-span-2'}`}>
      <p className="ai-result-label">{compact ? '更多类似音乐' : '寻找更多类似音乐'}</p>
      <div className="music-search-links">
        {links.map((link) => (
          <a
            className={`music-search-link is-${link.platform}`}
            href={link.url}
            key={link.platform}
            rel="noreferrer"
            target="_blank"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}
