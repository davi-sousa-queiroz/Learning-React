import { useState } from "react";
import './App.css'

const WORDS = [
    "APPLE", "BANANA", "ORANGE", "GUITAR", "ROCKET", "PLANET", "PYTHON",
    "JAVASCRIPT", "REACT", "COMPONENT", "KEYBOARD", "MONITOR", "HEADPHONES",
    "COMPUTER", "INTERNET", "ELEPHANT", "GIRAFFE", "PENGUIN", "DOLPHIN",
    "CROCODILE", "MOUNTAIN", "OCEAN", "DESERT", "FOREST", "VOLCANO",
    "DIAMOND", "CRYSTAL", "SHADOW", "THUNDER", "LIGHTNING", "ASTRONAUT",
    "GALAXY", "UNIVERSE", "SATELLITE", "TELESCOPE", "DRAGON", "CASTLE",
    "WIZARD", "KNIGHT", "TREASURE", "ADVENTURE", "MYSTERY", "PUZZLE",
    "CHALLENGE", "KNOWLEDGE", "DEVELOPER", "ALGORITHM", "DATABASE",
    "FRAMEWORK", "PROGRAMMING"
];

export default function App() {

    const [wrongGuesses, setWrongGuesses] = useState(0)

    const [randomWord, setRandomWord] = useState(() => 
        WORDS[Math.floor(Math.random() * WORDS.length)]
    );

    const [guessedLetters, setGuessedLetters] = useState([]);
    const [guessedLetter, setGuessedLetter] = useState('');

    function playAgain() {
        setWrongGuesses(0)
        setRandomWord(() => 
        WORDS[Math.floor(Math.random() * WORDS.length)])
        setGuessedLetter([])
        setGuessedLetters('')
    }

    function handleSubmit(event) {
        event.preventDefault();

        const cleanGuess = guessedLetter.trim().toLowerCase();

        if (cleanGuess && !guessedLetters.includes(cleanGuess)) {
            setGuessedLetters([...guessedLetters, cleanGuess]);
        }

        if (!randomWord.includes(cleanGuess.toUpperCase()) && !guessedLetters.includes(cleanGuess)) {
            setWrongGuesses(wrongGuesses + 1)
        }

        setGuessedLetter('');
    }

    const displayedWord = randomWord
        .split('')
        .map((letter) => guessedLetters.includes(letter.toLowerCase()) ? letter : '_')
        .join(' ');

    return (
        <form onSubmit={handleSubmit}>
            <div className="top">
                <p>{wrongGuesses < 6 ? displayedWord : 'Game Over!'}</p>
                {wrongGuesses < 6 ? <p>Wrong Guesses: {wrongGuesses}</p> : <button onClick={playAgain}  className="playAgain" >Play Again</button>}
            </div>
            <div className="bottom">
                <input
                    value={guessedLetter}
                    onChange={(event) => setGuessedLetter(event.target.value)}
                    type="text"
                    maxLength={1}
                />
                <button type="submit">Submit</button>
            </div>
        </form>
    );
}
