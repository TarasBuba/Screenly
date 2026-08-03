import { useQuery } from '@tanstack/react-query';
import { createFileRoute, notFound  } from '@tanstack/react-router';

const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN;

export const Route = createFileRoute('/movie/$movieId')({
  loader: async ({ context, params }) => {
    await context.queryClient.ensureQueryData({
      queryKey: ['movieId', params.movieId],
      queryFn: async () => {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${params.movieId}`,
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
      },
    });
    return { movieId: params.movieId };
  },
  component: () => {
    const movieId = Route.useParams().movieId;
    const { data } = useQuery({
      queryKey: ['movieId', movieId],
      queryFn: async () => {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}`,
          {
            headers: {
              Authorization: `Bearer ${bearerToken}`,
              accept: 'application/json',
            },
          },
        );
        return res.json();
      },
    });
    return (
      <div>
        <h1>{data?.title}</h1>
        <p>{data?.overview}</p>
        <p>Release Date: {data?.release_date}</p>
        <p>Rating: {data?.vote_average}</p>
      </div>
    );
  },
  errorComponent: ({ error }) => {
    return <div>Something went wrong: {error.message}</div>;
  },
  notFoundComponent: () => {
    return <div>Page not found</div>;
  },
});
