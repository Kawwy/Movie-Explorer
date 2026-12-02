import Navbar from "../components/common/Navbar.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import TrendingMovies from "../components/home/TrendingMovies.jsx";
import MovieCard from "../components/common/MovieCard.jsx";

function Home() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />
      <HeroSection />
      <TrendingMovies />
      <MovieCard />
    </div>
  );
}

export default Home;
