export function AboutMe() {
  return (
    <article className="about-card">
      <div className="card-heading">
        <h2>A little about me</h2>
        <span className="tag">CURIOUS HUMAN</span>
      </div>

      <h3>Hey, I'm Davi.</h3>

      <p className="about-description">
        An aspiring developer who likes making things,
        learning something new, and finding inspiration
        in everyday life.
      </p>

      <div className="learning">
        <p className="eyebrow">CURRENTLY LEARNING</p>
        <h4>React, one component at a time.</h4>
        <p>Building this dashboard from scratch.</p>
      </div>
    </article>
  )
}