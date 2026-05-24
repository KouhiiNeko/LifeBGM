export default function PlayingWave() {
  return (
    <div className="playing-wave" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span key={index} style={{ animationDelay: `${index * 70}ms` }} />
      ))}
    </div>
  )
}
