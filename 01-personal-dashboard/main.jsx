import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ProjectFrame from '../site/ProjectFrame.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ProjectFrame variant="project-frame--dashboard">
            <App />
        </ProjectFrame>
    </StrictMode>
)
