const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

class Movie {
    constructor(title, director) {

        if (!title) {
            throw new Error("Titel is verplicht");
        }

        if (!director) {
            
            throw new Error("Regisseur is verplicht");
        }

        this.title = title;
        this.director = director;
    }

    describe() {
        return `${this.title} - ${this.director}`;
    }
}

class Series extends Movie {

  constructor(title, director, seasons) {

    super(title, director);

    this.seasons = seasons;
  }

  describe() {
  return `${this.title} - ${this.director} (${this.seasons} seizoenen)`;
}
}

const movies = [
  new Movie("Interstellar", "Christopher Nolan"),

  new Movie("Avengers", "Marvel"),

  new Series("Breaking Bad", "Vince Gilligan", 5)
];

app.get("/movies", (req, res) => {
  res.json(movies);
});

app.post("/movies", (req, res) => {

  try {

    const { title, director, seasons } = req.body;

   let movie;

   if (seasons) {
   movie = new Series(title, director, Number(seasons));
   } else {
    movie = new Movie(title, director);
   }

    movies.push(movie);

    res.status(201).json(movie);

  } catch (err) {

    res.status(400).json({
      error: err.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server draait op http://localhost:3000");
});