import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";

const Browse = () => {
  useNowPlayingMovies();
  usePopularMovies();

  return (
    <div>
      <Header />
      <MainContainer />
      <SecondaryContainer />
      {/* Browse */}

      {/*
          MainContainer
            - VideoBackground
            - VideoTitle
          SecondaryContainer
            - MovieList * N
              - cards * N
      */}
    </div>
  );
};

export default Browse;
