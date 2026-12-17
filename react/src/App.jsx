import { useState } from "react";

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

    const [randomWord] = useState(() => 
        WORDS[Math.floor(Math.random() * WORDS.length)]
    );

    const [guessedLetters, setGuessedLetters] = useState([]);
    const [guessedLetter, setGuessedLetter] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        const cleanGuess = guessedLetter.trim().toLowerCase();

        if (cleanGuess && !guessedLetters.includes(cleanGuess)) {
            setGuessedLetters([...guessedLetters, cleanGuess]);
        }

        setGuessedLetter('');
    }

    const displayedWord = randomWord
        .split('')
        .map((letter) => guessedLetters.includes(letter.toLowerCase()) ? letter : '_')
        .join(' ');

    return (
        <form onSubmit={handleSubmit}>
            <p>{displayedWord}</p>
            <input
                value={guessedLetter}
                onChange={(event) => setGuessedLetter(event.target.value)}
                type="text"
                maxLength={1}
            />
            <button type="submit">Submit</button>
        </form>
    );
}
