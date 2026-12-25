import type { BookStatus } from '../types/book';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string;
  onGenreChange: (value: string) => void;
  genres: string[];
  selectedStatus: 'All' | BookStatus;
  onStatusChange: (value: 'All' | BookStatus) => void;
  resultCount: number;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  genres,
  selectedStatus,
  onStatusChange,
  resultCount,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Filter library catalog">
      <div className="filter-bar__group">
        <label htmlFor="book-search">Search</label>
        <input
          id="book-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Title, author, or ISBN..."
        />
      </div>

      <div className="filter-bar__group">
        <label htmlFor="genre-filter">Genre</label>
        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
        >
          <option value="All">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="status-filter">Availability</label>
        <select
          id="status-filter"
          value={selectedStatus}
          onChange={(e) =>
            onStatusChange(e.target.value as 'All' | BookStatus)
          }
        >
          <option value="All">All statuses</option>
          <option value="Available">Available</option>
          <option value="Checked Out">Checked Out</option>
          <option value="Reserved">Reserved</option>
        </select>
      </div>

      <p className="filter-bar__count" aria-live="polite">
        {resultCount} {resultCount === 1 ? 'book' : 'books'} found
      </p>
    </section>
  );
}