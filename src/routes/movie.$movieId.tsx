import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import movieQueryOptions from '../../src/queries/movie.queries.ts';

export const Route = createFileRoute('/movie/$movieId')({
  loader: async ({ context, params }) => {
    await context.queryClient.ensureQueryData(
      movieQueryOptions(params.movieId),
    );
    return { movieId: params.movieId };
  },
  component: Movie,
  errorComponent: ({ error }) => {
    return <div>Something went wrong: {error.message}</div>;
  },
  notFoundComponent: () => {
    return <div>Page not found</div>;
  },
});

// не погано винести в окремий файл
export function Movie() {
  const movieId = Route.useParams().movieId;
  const { data } = useSuspenseQuery(movieQueryOptions(movieId));

  return (
      <div className="m-auto min-w-xl p-4 bg-black">
        <div className="relative z-10 h-60">
          <img
            src={'https://image.tmdb.org/t/p/w1280' + data.backdrop_path}
            alt="Backdrop Image"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent"></div>
        </div>
        <div className="flex gap-20 justify-center">
          <div>
            <img
              src={'https://image.tmdb.org/t/p/w500' + data.poster_path}
              alt={data.title}
              className="rounded-lg"
            />
          </div>
          <div className="flex flex-col gap-2 max-w-2/6">
            <h1 className="text-3xl font-bold text-gray-900 ">{data.title}</h1>
            <p className="text-gray-600">{data.overview}</p>
            <p className="text-gray-500">Release Date: {data.release_date}</p>
            <p className="text-gray-500">Rating: {data.vote_average}</p>
            <p className="text-gray-500">Vote Count: {data.vote_count}</p>
            <p className="text-gray-500">Popularity: {data.popularity}</p>
            <p></p>
          </div>
        </div>
      </div>
    );
  };
