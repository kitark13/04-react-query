// import { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import { Toaster, toast } from "react-hot-toast";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import { useState } from "react";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

function App() {
  const [movies, SetMovies] = useState<Movie[]>([]);
  const [loading, SetLoading] = useState(false);
  const [error, SetError] = useState<string | null>(null);
  const [selected, SetSelected] = useState<Movie | null>(null);

  const handleSearch = async (query: string) => {
    SetMovies([]);
    SetError(null);
    SetLoading(true);

    try {
      const data = await fetchMovies({ query });
      if (!data.results || data.results.length === 0) {
        toast.error("No movies found for your request.");
        SetMovies([]);
        return;
      }
      SetMovies(data.results);
    } catch (error) {
      console.log(error);
      SetError("Failed to retrieve data");
      toast.error("Failed to retrieve data");
    } finally {
      SetLoading(false);
    }
  };

  const handleSelect = (movie: Movie) => {
    SetSelected(movie);
  };

  const handleCloseModal = () => {
    SetSelected(null);
  };

  return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      <main>
        {loading && <Loader />}
        {error && <ErrorMessage />}
        {!loading && !error && (
          <MovieGrid movies={movies} onSelect={handleSelect} />
        )}
      </main>
      <MovieModal movie={selected} onClose={handleCloseModal} />
    </>
  );
}

export default App;
