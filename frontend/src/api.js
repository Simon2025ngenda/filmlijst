export async function getMovies() {
  const response = await fetch("http://localhost:3000/movies");

  if (!response.ok) {
    throw new Error("Films ophalen mislukt");
  }

  return await response.json();
}

export async function addMovie(movie) {
  const response = await fetch("http://localhost:3000/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie)
  });

  if (!response.ok) {
    throw new Error("Film toevoegen mislukt");
  }

  return await response.json();
}