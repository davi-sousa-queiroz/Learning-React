export default function App() {
    return (
        <>
            <WelcomeButton />
            <ActionButtons />
            <GreetingButtons />
            <ColorButtons />
        </>
    )
}

// Exercise 1

function WelcomeButton() {

    function handleClick() {
        console.log('Welcome to React!')
    }

    return (
        <button onClick={handleClick} >
            Click Me!
        </button>
    )
}

// Exercise 2

function ActionButtons() {
    function handleLike() {
        console.log('You liked this post!')
    }

    function handleShare() {
        console.log('You shared this post!')
    }

    return (
        <> 
            <button onClick={handleLike} >
                Like ❤️
            </button>
            <button onClick={handleShare} >
                Share ↗️
            </button>
        </>
    )
}

// Exercise 3

function GreetingButtons() {
    function greet(name) {
        console.log(`Hello, ${name}!`)
    }

    return (
        <>  
            <button onClick={() => greet("Alex")} >Alex</button>
            <button onClick={() => greet("Sarah")} >Sarah</button>
            <button onClick={() => greet("Davi")} >Davi</button>
        </>
    )
}

// Exercise 4

function ColorButtons() {
    function handleClick(event) {
        console.log(event.target.textContent)
    }

    return (
        <>  
            <button onClick={handleClick} >Red</button>
            <button onClick={handleClick} >Blue</button>
            <button onClick={handleClick} >Green</button>
        </>
    )
}