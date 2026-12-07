import { useState } from 'react'

export default function App() {
    const [user, setUser] = useState({
        name: 'Alex',
        age: 20,
        city: 'New York'
    })

    const [tasks, setTasks] = useState([
        'Study React',
        'Practice JavaScript',
        'Learn TypeScript'
    ])
    
    const [count, setCount] = useState(0)

    const [products, setProducts] = useState([
        { id: 1, name: 'Keyboard', price: 50 },
        { id: 2, name: 'Mouse', price: 25 },
        { id: 3, name: 'Monitor', price: 200 }
    ])

    // Your code here

    function age() {
        setUser({
            ...user,
            age: user.age + 1
        })
    }

    function addTask() {
        setTasks([
            ...tasks,
            'Learn Javascript'
        ])
    }

    function removeTask() {
        setTasks(tasks.filter((task) => {
            return task !== 'Practice JavaScript'
        }))
    }

    function increment() {
        setCount( count => count++ )
    }

    

    return (
        <div>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>City: {user.city}</p>

            <button onClick={age}>
                Update Age
            </button>
        </div>
    )
}