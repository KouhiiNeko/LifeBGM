import SceneCard from './SceneCard.jsx'

export default function SceneGrid({ scenes, onSelectScene }) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {scenes.map((scene, index) => (
        <SceneCard
          key={scene.id}
          scene={scene}
          index={index}
          onSelect={() => onSelectScene(scene)}
        />
      ))}
    </section>
  )
}
