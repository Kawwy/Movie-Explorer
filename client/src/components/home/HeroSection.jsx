import { Search } from "lucide-react";

function HeroSection() {
  return (
    <section className="bg-slate-950 px-6 py-4 text-white">
      <span className="flex items-center bg-orange-950 px-2 py-1 rounded-lg w-fit text-orange-600">
        <p className="font-bold text-xs">MOVIE EXPLORER</p>
      </span>
      <h1 className="mt-2 font-bold text-2xl">
        Discover Your Next Favorite Movie
      </h1>
      <p className="mt-2 text-slate-400">
        Explore thousands of films and find your perfect match.
      </p>
      <div className="flex justify-between items-center gap-2 bg-slate-800 mt-4 px-2 py-2 rounded-lg">
        <div className="flex gap-2">
          <label htmlFor="movie-search">
            {" "}
            <Search size={16} />
          </label>
          <input
            id="movie-search"
            className="flex-1 bg-transparent focus:outline-none min-w-0 text-white placeholder:text-slate-500 text-sm shrink-0"
            type="text"
            placeholder="Search for movies..."
          ></input>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 px-2 py-3 rounded-lg">
          Search
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
