import { useQuery } from '@tanstack/react-query';

function useGenresFilter() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: async () => {
      const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;
      const response = await fetch(
        `https://api.themoviedb.org/3/genre/movie/list`,
        {
          headers: {
            Authorization: `Bearer ${bearerToken}`,
            accept: 'application/json',
          },
        },
      );
      const data = await response.json();
      return data.genres;
    },
  });
}

export default useGenresFilter;
