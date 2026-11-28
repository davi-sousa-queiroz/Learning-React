const hobbies = [
  {
    category: 'ON REPEAT',
    title: 'Music',
    description: 'A playlist for every mood.'
  },
  {
    category: 'JUST FOR FUN',
    title: 'Gaming',
    description: "One more level, then I'm done."
  },
  {
    category: 'STAY CURIOUS',
    title: 'Photography',
    description: 'Finding beauty in the ordinary.'
  }
]

export function OffTheClock() {
  return (
    <section className="hobbies-section">
      <div className="section-heading">
        <h2>Off the clock</h2>
        <p>A few things that make me, me.</p>
      </div>

      <div className="hobbies-grid">
        {hobbies.map(hobby => (
          <article className="hobby-card" key={hobby.title}>
            <p className="hobby-category">{hobby.category}</p>
            <h3>{hobby.title}</h3>
            <p className="hobby-description">{hobby.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}