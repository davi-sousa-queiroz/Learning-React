const products = [
    { id: 1, name: 'Keyboard', price: 50, available: true },
    { id: 2, name: 'Mouse', price: 25, available: false },
    { id: 3, name: 'Monitor', price: 200, available: true },
    { id: 4, name: 'Headphones', price: 80, available: false }
]

export default function App() {
    return (
        <>
            <WelcomePanel />
            <AccountPanel isLoggedIn={true} username="Davi" />
            <AccountPanel isLoggedIn={false} username="Davi" />

            <ProductCatalog />
        </>
    )
}

function WelcomePanel() {

    function handleClick() {
        console.log("You're back to studying React!")
    }

    function showWarning() {
        console.log("don't forget to practice!")
    }

    return (
        <>
            <h1>Welcome to React!</h1>
            <button onClick={handleClick} >Show Message</button>
            <button onClick={showWarning} >Show Warning</button>
        </>
    )
}

function AccountPanel( {isLoggedIn, username} ) {

    function logOut() {
        console.log('Logging out...')
    }

    function logIn () {
        console.log('Logging in...')
    }

    return (
        <div>
            {isLoggedIn ? (
                <>
                    <p>Welcome Back {username}!</p>
                    <button onClick={logOut} >Log Out</button>
                </>
            ) : (
                <>
                    <p>Please Log in!</p>
                    <button onClick={logIn} >Log in</button>
                </>
            )} 
        </div>
    )
}

function ProductCatalog() {
    return (
        <div>
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    available={product.available}
                />
            ))}
        </div>
    )
}

function ProductCard({name, price, available}) {
    return (
        <div>
            <h2>{name}</h2>
            <p>${price}</p>
            <p>{available ? "In stock." : "Out of stock."}</p>
        </div>
    )
}