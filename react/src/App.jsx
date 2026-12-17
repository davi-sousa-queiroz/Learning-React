import { useState } from "react"

export default function App() {

    const words = [
        "APPLE",
        "BANANA",
        "ORANGE",
        "GUITAR",
        "ROCKET",
        "PLANET",
        "PYTHON",
        "JAVASCRIPT",
        "REACT",
        "COMPONENT",
        "KEYBOARD",
        "MONITOR",
        "HEADPHONES",
        "COMPUTER",
        "INTERNET",
        "ELEPHANT",
        "GIRAFFE",
        "PENGUIN",
        "DOLPHIN",
        "CROCODILE",
        "MOUNTAIN",
        "OCEAN",
        "DESERT",
        "FOREST",
        "VOLCANO",
        "DIAMOND",
        "CRYSTAL",
        "SHADOW",
        "THUNDER",
        "LIGHTNING",
        "ASTRONAUT",
        "GALAXY",
        "UNIVERSE",
        "SATELLITE",
        "TELESCOPE",
        "DRAGON",
        "CASTLE",
        "WIZARD",
        "KNIGHT",
        "TREASURE",
        "ADVENTURE",
        "MYSTERY",
        "PUZZLE",
        "CHALLENGE",
        "KNOWLEDGE",
        "DEVELOPER",
        "ALGORITHM",
        "DATABASE",
        "FRAMEWORK",
        "PROGRAMMING"
    ]

    const randomWord = words[Math.floor(Math.random() * words.length)]

    const guessedLetters = ['a', 'b', 'c', 'd', 'e', 'i', 'o', 'u', 't']

    const displayedWord = randomWord.split('').map((letter) => guessedLetters.includes(letter.toLowerCase()) ? letter : '_').join(' ')

    return (
        <>
            <p>{displayedWord}</p>
        </>
    )
}