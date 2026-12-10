import { useState } from "react"
import './App.css'

export default function App() {
    return (
        <FeedbackForm />
    )
}

function Greet() {
    const [name, setName] = useState('')

    function updateInput(event) {
        setName(event.target.value)
    }

    return (
        <div>
            <input
            type="text"
            value={name}
            onChange={updateInput}
             />

             <p>{name === '' ? 'Enter Your name' : `Hello, ${name}!`}</p>
        </div>
    )
}

function CharacterCounter () {
    const [input, setInput] = useState('') 

    function updateValue(event) {
        setInput(event.target.value)
    }

    return (
        <>
            <input 
            type="text"
            onChange={updateValue}
            value={input} />

            <p>{input.length > 20 ? 'Can not go over 20 characters' : `Characters: ${input.length}`}</p>

            <button onClick={() => setInput('')}>Clear</button>
        </>
    )
}

function PasswordChecker() {
    const [password, setPassword] = useState('')

    function updatePassword(event) {
        setPassword(event.target.value)
    }

    return (
        <div>
            <input
            type="text"
            onChange={updatePassword}
            value={password} />

            <button onClick={() => setPassword('')} >clear</button>

            <p>Characters: {password.length}</p>

            <p>
                {password.length < 8 ? 'Password must be at least 8 characters' : password.length > 20 ? 'Password can not be over 20 characters.' : 'Password is valid'}
            </p>
        </div>
    )
}

function Search() {

    const products = [
        'Keyboard',
        'Mouse',
        'Monitor',
        'Headphones',
        'Webcam',
        'Microphone'
    ]

    const [search, setSearch] = useState('')

    function updateSearch(event) {
        setSearch(event.target.value)
    }

    const filteredProducts = products.filter((product) =>
        product.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <input
            type="text"
            onChange={updateSearch}
            value={search} />

            <ul>
                {filteredProducts.length === 0 ? 'No results.' : filteredProducts.map((product) => (
                    <li key={product} >{product}</li>
                ))}
            </ul>
        </div>
    )
}

function NameFinder() {

    const names = [
        'Alex',
        'Davi',
        'Michael',
        'Sarah',
        'Daniel',
        'Amanda',
        'David',
        'Sophia'
    ]


    const [search, setSearch] = useState('')

    function updateSearch(event) {
        setSearch(event.target.value)
    }

    const filteredNames = names.filter((name) =>
        name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <input
            type="text"
            onChange={updateSearch}
            value={search}
            placeholder="Enter Name" />

            <ul>
                {filteredNames.length === 0 ? 'No results.' : filteredNames.map(name => (
                    <li key={name}>{name}</li>
                ))}
            </ul>

        </div>
    )
}

function MovieFinder() {
    const [search, setSearch] = useState('')

    const movies = [
        'Interstellar',
        'Inception',
        'The Dark Knight',
        'Avatar',
        'The Matrix',
        'Titanic',
        'Dune',
        'Oppenheimer'
    ]

    const filteredMovies = movies.filter((movie) => movie.toLowerCase().includes(search.toLowerCase()))

    function updateSearch(event) {
        setSearch(event.target.value)
    }

    return (
        <>
            <input 
            type="text"
            value={search}
            onChange={updateSearch} />

            <ul>
                {filteredMovies.length === 0 ? 'No results.' : filteredMovies.map((movie) => (
                    <li key={movie} >{movie}</li>
                ))}
            </ul>
        </>
    )
}

function ProgramingLanguageFinder() {

    const languages = [
        'JavaScript',
        'Python',
        'TypeScript',
        'Java',
        'C++',
        'Rust',
        'Go',
        'Ruby',
        'PHP',
        'Swift'
    ]

    const [search, setSearch] = useState('')

    function updateSearch (event) {
        setSearch(event.target.value)
    }

    const filteredLanguages = languages.filter((language) => language.toLowerCase().includes(search.toLowerCase()))

    return (
        <div>
            <input
            type="text"
            value={search}
            onChange={updateSearch}
            placeholder="Search Programing Languages" />
            <p>Matched Results: {filteredLanguages.length}</p>
            <ul>
                {filteredLanguages.length === 0 ? 'No results found.' : filteredLanguages.map((language) => (
                    <li key={language} >{language}</li>
                ))}
            </ul>
        </div>
    )
}

function SubmitForm() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [info, setInfo] = useState(null)

    function updateName(event) {
        setName(event.target.value)
    }

    function updateEmail(event) {
        setEmail(event.target.value)
    }

    function updatePassword(event) {
        setPassword(event.target.value)
    }

    function submitForm(event) {
        event.preventDefault()

        setInfo({
            name: name,
            email: email
        })
    }

    return (
        <form onSubmit={submitForm} className="submitForm">
            <input value={name} onChange={updateName} placeholder="Name" type="text" id="name" name="name" required />
            <input value={email} onChange={updateEmail} placeholder="Email" type="email" id="email" name="email" required />
            <input value={password} onChange={updatePassword} placeholder="password" type="Password" id="password" name="password" required />

            {info && <p>{info.name} {info.email}</p>}
            <button type="submit">Send</button>
        </form>
    )
}

function FeedbackForm() {

    const [name, setName] = useState('')
    const [rating, setRating] = useState('')
    const [feedback, setFeedback] = useState('')
    const [info, setInfo] = useState(null)

    function updateName(event) {
        setName(event.target.value)
    }

    function updateRating(event) {
        setRating(event.target.value)
    }

    function updateFeedback(event) {
        setFeedback(event.target.value)
    }

    function handleSubmit(event) {
        event.preventDefault()
        setInfo({
            name,
            rating,
            feedback
        })
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className="submitForm">
                <label htmlFor="name">Name</label>
                <input
                    value={name}
                    onChange={updateName}
                    placeholder="Your name"
                    type="text"
                    id="name"
                    name="name"
                    required
                />

                <label htmlFor="rating">Rating</label>
                <select
                    value={rating}
                    onChange={updateRating}
                    id="rating"
                    name="rating"
                    required
                >
                    <option value="" disabled>Select a rating</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>

                <label htmlFor="feedback">Feedback</label>
                <textarea
                    value={feedback}
                    onChange={updateFeedback}
                    id="feedback"
                    name="feedback"
                    rows="5"
                    required
                />

                <button type="submit">Submit feedback</button>
            </form>

            {info && (
                <section aria-live="polite">
                    <p>Name: {info.name}</p>
                    <p>Rating: {info.rating}</p>
                    <p>Feedback: {info.feedback}</p>
                    <p>
                        {info.rating === '5'
                            ? 'Excellent! Thanks for the amazing feedback!'
                            : Number(info.rating) >= 3
                                ? 'Thanks for your feedback!'
                                : "We'll work on improving!"}
                    </p>
                </section>
            )}
        </div>
    )
}