import { useState } from "react"

export default function App() {
    const [count, setCount] = useState(0)

    const [theme, setTheme] = useState('light')

    const [username, setUsername] = useState('Davi')

    return (
        <>
            <NameInput username={username} setUsername={setUsername} />
            <ProfilePreview username={username} />
        </>
    )
}

function CounterDisplay({count}) {
    return (
        <p>{count}</p>
    )
}

function CounterControls({count, onChangeCount}) {
    return (
        <>
            <button onClick={() => onChangeCount(count + 1)} >+</button>
            <button onClick={() => onChangeCount(count - 1)} >-</button>
        </>
    )
}

function ThemeButton({theme, onChangeTheme}) {
    return (
        <>
            <button onClick={() => theme === 'light' ? onChangeTheme('dark') : onChangeTheme('light')} >Switch Theme</button>
        </>
    )
}

function ThemeDisplay({theme}) {
    return (
        <>
            <p>Theme: {theme}</p>
        </>
    )
}

function NameInput({username, setUsername}) {
    return (
        <>
            <input value={username} onChange={(event) => setUsername(event.target.value)} type="text" />
        </>
    )
}

function ProfilePreview({username}) {
    return (
        <p>Hello, {username}!</p>
    )
}