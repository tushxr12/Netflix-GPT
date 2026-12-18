import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  // Fetch trailer using MovieId & update the store with trailer video data
  const getMovieVideos = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/" + movieId + "/videos?language=en-US",
      API_OPTIONS,
    );
    const dataInJson = await data.json();
    // console.log(dataInJson);

    const filterData = dataInJson.results?.filter(
      (video) => video.type === "Trailer",
    );
    const trailer =
      filterData?.length === 0 ? dataInJson.results[0] : filterData[0];
    // console.log("Trailer : ", trailer);
    // setTrailerId(trailer.key);

    dispatch(addTrailerVideo(trailer));
  };

  useEffect(() => {
    getMovieVideos();
    // eslint-disable-next-line
  }, []);
};

export default useMovieTrailer;
