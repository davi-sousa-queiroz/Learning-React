import './project-frame.css'

export default function ProjectFrame({ children, variant = '' }) {
    return (
        <div className={`project-frame ${variant}`}>
            <a className="back-link" href="../">Back to all projects</a>
            {children}
        </div>
    )
}
