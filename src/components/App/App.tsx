import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";

import SearchBar from "../SearchBar/SearchBar";
import { Toaster, toast } from "react-hot-toast";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";

import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import type { TMBDResponse } from "../../services/movieService";
import css from "./App.module.css";

function App() {
  // const [movies, SetMovies] = useState<Movie[]>([]);
  // const [loading, SetLoading] = useState(false);
  // const [error, SetError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, SetSelected] = useState<Movie | null>(null);

  const { data, isFetching, isError } = useQuery<TMBDResponse>({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies({ query, page }),
    enabled: query.length > 0,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (data && data.results.length === 0 && !isFetching && !isError) {
      toast.error("No movies found your request");
    }
  }, [data, isFetching, isError]);

  const handleSearch = async (query: string) => {
    if (!query) {
      toast.error("Please enter a search query");
      return;
    }

    setQuery(query);
    setPage(1);

    // SetMovies([]);
    // SetError(null);
    // SetLoading(true);

    //   try {
    //     const data = await fetchMovies({ query });
    //     if (!data.results || data.results.length === 0) {
    //       toast.error("No movies found for your request.");
    //       SetMovies([]);
    //       return;
    //     }
    //     SetMovies(data.results);
    //   } catch (error) {
    //     console.log(error);
    //     SetError("Failed to retrieve data");
    //     toast.error("Failed to retrieve data");
    //   } finally {
    //     SetLoading(false);
    //   }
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
        {isFetching && <Loader />}
        {isError && <ErrorMessage />}
        {data && data.total_pages > 1 && (
          <ReactPaginate
            pageCount={data.total_pages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          />
        )}
        {!isFetching && !isError && data && (
          <MovieGrid movies={data.results} onSelect={handleSelect} />
        )}
      </main>
      <MovieModal movie={selected} onClose={handleCloseModal} />
    </>
  );
}

export default App;
