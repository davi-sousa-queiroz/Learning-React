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
        setGuessedLetter('')
        setGuessedLetters([])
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

    const hasWon = randomWord.split('').every(letter => guessedLetters.includes(letter.toLowerCase()))

    return (
        <form onSubmit={handleSubmit}>
            <div className="top">
                <p>{hasWon ? 'You Win!' : wrongGuesses > 5 ? 'You Lose' : displayedWord}</p>
                {wrongGuesses < 6 && <p>Wrong Guesses: {wrongGuesses}/6</p>}
                {hasWon && <button onClick={playAgain} type="button"  className="playAgain" >Play Again</button>}
                {wrongGuesses > 5 && <button onClick={playAgain} type="button"  className="playAgain" >Play Again</button>}
            </div>
            <div className="bottom">
                <input
                    value={guessedLetter}
                    onChange={(event) => setGuessedLetter(event.target.value)}
                    type="text"
                    maxLength={1}
                    disabled={hasWon || wrongGuesses > 5}
                />
                <button disabled={hasWon || wrongGuesses > 5} type="submit">Submit</button>
            </div>
        </form>
    );
}
