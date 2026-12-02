import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="flex justify-between items-center bg-slate-900 px-6 py-4 text-white">
      <h1 className="font-bold text-2xl">Movie Explorer</h1>
      <nav>
        <ul className="flex flex-nowrap items-center gap-4">
          <li className="text-slate-300 hover:text-white transition-colors">
            <Link to="/">Home</Link>
          </li>
          <li className="text-slate-300 hover:text-white transition-colors">
            <Link to="movies/">Movies</Link>
          </li>
          <li className="text-slate-300 hover:text-white transition-colors">
            <Link to="watchlist/">Watchlist</Link>
          </li>
          <li>
            <button className="bg-orange-500 hover:bg-orange-600 px-3 py-1 rounded-lg text-white transition-colors">
              Sign In
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
