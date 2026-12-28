import { useState } from "react";

export default function App() {
  const [string, setString] = useState("");

  function updateText(event) {
    setString(event.target.value);
  }

  function submit(event) {
    event.preventDefault();
    console.log(string);
  }

  return (
    <>
      <form onSubmit={submit}>
        <input
          onChange={updateText}
          value={string}
          placeholder="Type Something.."
          type="text"
        />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
