import { useState } from 'react'

export default function App() {

    const [count, setCount] = useState(0);

    function add() {
        setCount(count + 1)
    }

    function subtract() {
        setCount(count - 1)
    }

    function clear() {
        setCount(count == 0)
    }

    return (
        <>
            <h1>Count: {count}</h1>
            <button onClick={add} >+</button>
            <button onClick={subtract} >-</button>
            <button onClick={clear} >Clear</button>
            <h2>{count > 0 ? 'Positive' : count < 0 ? 'Negitive' : 'Zero' }</h2>
        </>
    )
}