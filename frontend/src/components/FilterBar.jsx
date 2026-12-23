export default function FilterBar({ genres, genre, onGenreChange, search, onSearchChange }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by title or author"
        aria-label="Search by title or author"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select aria-label="Filter by genre" value={genre} onChange={(e) => onGenreChange(e.target.value)}>
        <option value="All">All genres</option>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    </div>
  );
}
