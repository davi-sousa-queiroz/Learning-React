import { useEffect, useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(false);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://api.github.com/users/davi-sousa-queiroz")
      .then((response) => {
        if (!response.ok) {
          setStatus(response.status);
          throw new Error("Response Status Error");
        }
        return response.json();
      })
      .then((data) => {
        setUser(data);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {loading && <h1>Loading...</h1>}
      {error ? (
        <div>
          <p>Something went wrong..</p>
          {status && <p>Error Code: {status}</p>}
        </div>
      ) : (
        user && (
          <div>
            <img src={user.avatar_url} alt={`${user.login}'s avatar`} />
            <h1>{user.name}</h1>
            <h3>Username: {user.login}</h3>
            <h3>Followers: {user.followers}</h3>
            <h3>Public Repos: {user.public_repos}</h3>
          </div>
        )
      )}
    </>
  );
}
