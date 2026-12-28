import { useState } from "react";

export default function App() {
  const [string, setString] = useState("");

  function updateText(event) {
    setString(event.target.value);
  }

  return (
    <>
      <input
        onChange={updateText}
        value={string}
        placeholder="Type Something.."
        type="text"
      />
      <p>{string}</p>
    </>
  );
}
