import {queryOptions} from '@tanstack/react-query';
import {notFound} from '@tanstack/react-router';

const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;

const movieQueryOptions = (movieId: string) => {
    return queryOptions({
        queryKey: ['movie', movieId],
        queryFn: () => fetchMovie(movieId),
    });
    
}

async function fetchMovie(movieId: string) {
     const res = await fetch(
              `https://api.themoviedb.org/3/movie/${movieId}`,
              {
                headers: {
                  Authorization: `Bearer ${bearerToken}`,
                  accept: 'application/json',
                },
              },
            );
            if (!res.ok) {
              if (res.status === 404) {
                throw notFound();
              }
              throw new Error('Network response was not ok');
            }
            return res.json();
}

export default movieQueryOptions;