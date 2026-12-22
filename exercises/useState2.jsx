import { useState } from "react";

export default function App() {

    const [isLiked, setIsLiked] = useState(false)

    function toggleLike() {
        setIsLiked(!isLiked)
    }

    return(
        <>
            <button onClick={toggleLike} >{isLiked ? 'Liked ❤️' : "Like"}</button>
            <h3>{isLiked ? 'You have liked this post!' : 'You have not yet liked this post.'}</h3>
        </>
    )
}