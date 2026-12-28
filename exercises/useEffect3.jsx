import { useState, useEffect } from "react";

export default function App() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = `Name: ${name}`;
  }, [name]);

  return (
    <>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <p>{name}</p>
    </>
  );
}
