import { getMovies, addMovie } from "./api.js";

class Movie {
  constructor(title, director) {
    if (!title) throw new Error("Titel is verplicht");
    if (!director) throw new Error("Regisseur is verplicht");

    this.title = title;
    this.director = director;
  }
}


function render(movies) {
  const app = document.querySelector("#app");

  app.innerHTML = `
    <h1>🎬 Filmlijst</h1>

    <form id="movie-form">
      <input id="title" placeholder="Titel">
      <input id="director" placeholder="Regisseur">
      <button type="submit">Toevoegen</button>
    </form>

    <ul id="movie-list"></ul>
  `;

  const ul = document.querySelector("#movie-list");

  for (const movie of movies) {
    const li = document.createElement("li");

    li.textContent = movie.seasons
      ? `${movie.title} - ${movie.director} (${movie.seasons} seizoenen)`
      : `${movie.title} - ${movie.director}`;

    ul.appendChild(li);
  }

  const form = document.querySelector("#movie-form");

  form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const titleInput = document.querySelector("#title");
  const directorInput = document.querySelector("#director");

  const title = titleInput.value;
  const director = directorInput.value;

  try {

    await addMovie({
      title: title,
      director: director
    });

    const movies = await getMovies();
    render(movies);

    titleInput.value = "";
    directorInput.value = "";

  } catch (err) {

    alert("Er ging iets fout: " + err.message);

  }
});

}

async function start() {
  try {
    const movies = await getMovies();
    render(movies);
  } catch (err) {
    alert("Er ging iets fout: " + err.message);
  }
}

start();