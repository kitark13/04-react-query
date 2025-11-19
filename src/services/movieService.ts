import axios from "axios";
import type { Movie } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3/search/movie";

export interface TMBDResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface FetchMoviesParams {
  query: string;
  page?: number;
}

export async function fetchMovies({
  query,
  page = 1,
}: FetchMoviesParams): Promise<TMBDResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token) {
    throw new Error("VITE_TMDB_TOKEN is not defined");
  }
  const config = {
    params: {
      query,
      page,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.get(BASE_URL, config);
  return response.data;
}

export function getImgUrl(
  path: string | null,
  size: "w500" | "original" = "w500"
) {
  if (!path) {
    return "Not image";
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
