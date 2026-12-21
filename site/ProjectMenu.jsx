import './project-menu.css'

const projects = [
    {
        number: '01',
        title: 'Personal Dashboard',
        description: 'A personal space for goals, daily wins, and favorite things.',
        concepts: 'Components · JSX · Props',
        href: './01-personal-dashboard/',
        status: 'Explore project',
        available: true
    },
    {
        number: '02',
        title: 'Hangman',
        description: 'Guess the hidden word before the drawing is complete.',
        concepts: 'State · Events · User input',
        href: './02-hangman/',
        status: 'Play now',
        available: true
    },
    {
        number: '03',
        title: 'GitHub Profile Explorer',
        description: 'Search for a GitHub user and explore their profile.',
        concepts: 'Hooks · APIs · Async/Await',
        status: 'Coming soon',
        available: false
    },
    {
        number: '04',
        title: 'ConvertHub',
        description: 'A collection of useful unit and currency converters.',
        concepts: 'Routing · APIs · Reusable components',
        status: 'Coming soon',
        available: false
    }
]

export default function ProjectMenu() {
    return (
        <main className="portfolio">
            <header className="portfolio-header">
                <a className="wordmark" href="./" aria-label="Davi Queiroz, home">
                    DQ<span>.</span>
                </a>
                <span className="header-note">LEARNING BY BUILDING</span>
            </header>

            <section className="intro" aria-labelledby="page-title">
                <p className="eyebrow">MY REACT JOURNEY</p>
                <h1 id="page-title">Small projects.<br />Big progress.</h1>
                <p className="intro-copy">
                    A growing collection of things I am building as I learn React,
                    one idea at a time.
                </p>
            </section>

            <section className="projects" aria-label="React projects">
                {projects.map(project => {
                    const cardContent = (
                        <>
                            <div className="card-topline">
                                <span className="project-number">{project.number}</span>
                                <span className={`project-status${project.available ? ' is-live' : ''}`}>
                                    {project.status}
                                </span>
                            </div>
                            <h2>{project.title}</h2>
                            <p className="project-description">{project.description}</p>
                            <div className="card-bottom">
                                <span className="concepts">{project.concepts}</span>
                                {project.available && <span className="card-arrow" aria-hidden="true">↗</span>}
                            </div>
                        </>
                    )

                    return project.available ? (
                        <a className="project-card" href={project.href} key={project.number}>
                            {cardContent}
                        </a>
                    ) : (
                        <article className="project-card is-coming-soon" key={project.number}>
                            {cardContent}
                        </article>
                    )
                })}
            </section>

            <footer className="portfolio-footer">
                <span>Made while learning React</span>
                <a href="https://github.com/davi-sousa-queiroz/Learning-React">
                    View the source on GitHub
                </a>
            </footer>
        </main>
    )
}
