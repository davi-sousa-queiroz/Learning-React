import { useState } from 'react'

export default function App() {
    const [user, setUser] = useState({
        name: 'Alex',
        age: 20,
        city: 'New York'
    })

    function changeCity() {
        setUser({
            ...user,
            city: 'London'
        })
    }

    return (
        <div>
            <h1>{user.name}</h1>
            <p>Age: {user.age}</p>
            <p>City: {user.city}</p>

            <button onClick={changeCity}>
                Move to London
            </button>
        </div>
    )
}