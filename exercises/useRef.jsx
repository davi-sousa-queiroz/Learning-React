import { useRef } from "react";

export default function App() {
  const inputRef = useRef(null);

  const inputFocus = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} placeholder="Enter your name" />
      <button onClick={inputFocus}>Focus input</button>
    </>
  );
}
