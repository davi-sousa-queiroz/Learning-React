import { useState } from 'react'

export default function App() {

    const [user, setUser] = useState({
        name: 'Alex',
        age: 20,
        city: 'New York'
    })

    const [user2, setUser2] = useState({
        name: 'Alex',
        age: 20
    })

    const [products, setProducts] = useState([
        { id: 1, name: 'Keyboard', price: 50 },
        { id: 2, name: 'Mouse', price: 25 },
        { id: 3, name: 'Monitor', price: 200 }
    ])

    const [tasks, setTasks] = useState([
        'Study React',
        'Practice JavaScript'
    ])

    const [tasks2, setTasks2] = useState([
        { id: 1, title: 'Study React' },
        { id: 2, title: 'Practice JavaScript' },
        { id: 3, title: 'Learn TypeScript' }
    ])

    const [cart, setCart] = useState([
        { id: 1, name: 'Keyboard', price: 50, quantity: 1 },
        { id: 2, name: 'Mouse', price: 25, quantity: 1 },
        { id: 3, name: 'Monitor', price: 200, quantity: 1 }
    ])

    function changeCity() {
        setUser({
            ...user,
            city: 'London'
        })
    }

    function addCity() {
        setUser2({
            ...user2,
            city: 'New York'
        })
    }

    function increaseMousePrice() {
        setProducts(products.map(product => {
            if (product.id === 2) {
                return {...product, price: 35}
            } else {
                return product
            }
        }))
    }

    function addTask() {
        setTasks([
            ...tasks,
            'Learn TypeScript'
        ])
    }

    function removeTask() {
        setTasks2(tasks2.filter(task => task.id !== 2))
    }

    function increaseQuantity(id) {
        setCart(prevCart => {
            
            return prevCart.map(item => {
                if (item.id === id) {
                    return {...item, quantity: item.quantity + 1}
                }
        })
        })
    }

    function removeProduct(id) {
        setCart(prevCart => {
            return prevCart.filter(item => item.id !== id)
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