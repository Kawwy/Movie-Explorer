function MovieCard() {
  return (
    <article className="bg-slate-800 shadow-lg hover:shadow-xl rounded-lg w-fit overflow-hidden transition-shadow duration-300">
      <div className="p-3">
        <h3 className="font-semibold text-white">Movie Title</h3>
        <p className="mt-1 text-slate-400 text-sm">Release Year</p>
      </div>
    </article>
  );
}

export default MovieCard;
