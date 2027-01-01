fetch("https://api.github.com/users/torvalds")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => {
    console.log(error.message);
  });

// Happy new year!! Fri Jan 1, 2027 12:09AM
