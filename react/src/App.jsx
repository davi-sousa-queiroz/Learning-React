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

        if (!/^[a-z]$/.test(cleanGuess) || guessedLetters.includes(cleanGuess)) {
            setGuessedLetter('');
            return;
        }

        setGuessedLetters([...guessedLetters, cleanGuess]);

        if (!randomWord.includes(cleanGuess.toUpperCase())) {
            setWrongGuesses(wrongGuesses + 1);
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
            <svg
                className="hangman"
                viewBox="0 0 160 180"
                role="img"
                aria-label={`Hangman: ${wrongGuesses} of 6 incorrect guesses`}
            >
                <line className="gallows" x1="20" y1="165" x2="140" y2="165" />
                <line className="gallows" x1="50" y1="165" x2="50" y2="15" />
                <line className="gallows" x1="50" y1="15" x2="115" y2="15" />
                <line className="gallows" x1="115" y1="15" x2="115" y2="35" />
                {wrongGuesses >= 1 && <circle className="person" cx="115" cy="50" r="15" />}
                {wrongGuesses >= 2 && <line className="person" x1="115" y1="65" x2="115" y2="110" />}
                {wrongGuesses >= 3 && <line className="person" x1="115" y1="75" x2="95" y2="95" />}
                {wrongGuesses >= 4 && <line className="person" x1="115" y1="75" x2="135" y2="95" />}
                {wrongGuesses >= 5 && <line className="person" x1="115" y1="110" x2="95" y2="140" />}
                {wrongGuesses >= 6 && <line className="person" x1="115" y1="110" x2="135" y2="140" />}
            </svg>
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
