import { useState } from "react";

export default function App() {
  const [string, setString] = useState("");

  const [error, setError] = useState("");

  function updateText(event) {
    setString(event.target.value);
  }

  function submit(event) {
    event.preventDefault();
    if (string.trim() === "") {
      setError("Username is required");
      return;
    }

    setError("");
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
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Submit</button>
      </form>
    </>
  );
}
