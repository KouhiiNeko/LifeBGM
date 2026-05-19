export default function AIEntryCard({ onOpen }) {
  return (
    <button className="ai-entry-card" onClick={onOpen} type="button">
      <span className="ai-entry-copy">
        <span className="ai-entry-kicker">AI 点歌</span>
        <strong>AI 人生配乐导演</strong>
        <span>把当下心情拍成一段电影，再生成专属 BGM 氛围。</span>
      </span>

      <span className="ai-entry-action">进入导演模式</span>
      <span className="ai-entry-disc" aria-hidden="true" />
      <span className="ai-entry-shine" aria-hidden="true" />
    </button>
  )
}
