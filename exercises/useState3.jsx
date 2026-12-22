import { useState } from 'react'
import './App.css'

export default function App() {

    const [username, setUsername] = useState('Davi')
    const [status, setStatus] = useState("Online")

    function toggleName() {
        if (username === 'Davi') {
            setUsername('Developer')
        } else {
            setUsername("Davi")
        }
    }

    function toggleStatus() {
        if (status === "Online") {
            setStatus("Offline")
        } else {
            setStatus("Online")
        }
    }

    return (
        <main className="page-shell">
        <section className="profile-card" aria-labelledby="profile-title">
            <div className="profile-info">
            <p className="eyebrow">ACCOUNT</p>
            <h1 id="profile-title">User Profile</h1>

            <div className="profile-details">
                <div>
                <p className="field-label">Username</p>
                <p className="profile-value">{username}</p>
                </div>
                <div>
                <p className="field-label">Status</p>
                <p className="profile-value profile-status">
                    <span className="status-dot" aria-hidden="true" />
                    {status}
                </p>
                </div>
            </div>
            </div>

            <div className="profile-actions">
            <button onClick={toggleName} className="button button-secondary">Change Name</button>
            <button onClick={toggleStatus} className="button button-primary">Change Status</button>
            </div>
        </section>
        </main>
    )
}