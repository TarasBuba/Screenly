import useGenresFilter from "../components/GenreFilter/useGenresFilter";

const useGenres = () => {
    const {data: genres} = useGenresFilter();
    console.log(genres)
    return genres;
    
};

export default useGenres;