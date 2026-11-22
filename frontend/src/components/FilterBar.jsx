function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onResetFilters,
  onOpenNewTask,
  filteredCount,
  totalCount,
}) {
  const hasActiveFilters =
    searchTerm.trim() !== '' || statusFilter !== 'all' || priorityFilter !== 'all';

  return (
    <section
      className="card border-0 shadow-sm mb-4"
      aria-label="Filtriranje i pretraga zadataka"
    >
      <div className="card-body p-3">
        <div className="row g-2 align-items-center">
          {/* Pretraga po nazivu uživo */}
          <div className="col-12 col-md-4 col-xl-4">
            <div className="input-group">
              <span className="input-group-text bg-white text-muted">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="search"
                className="form-control"
                placeholder="Pretraži zadatke po nazivu..."
                aria-label="Pretraži zadatke po nazivu"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          {/* Filter po statusu */}
          <div className="col-6 col-md-3 col-xl-2">
            <select
              className="form-select"
              aria-label="Filtriraj po statusu"
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
            >
              <option value="all">Svi statusi</option>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          {/* Filter po prioritetu */}
          <div className="col-6 col-md-3 col-xl-2">
            <select
              className="form-select"
              aria-label="Filtriraj po prioritetu"
              value={priorityFilter}
              onChange={(e) => onPriorityFilterChange(e.target.value)}
            >
              <option value="all">Svi prioriteti</option>
              <option value="high">Visok prioritet</option>
              <option value="medium">Srednji prioritet</option>
              <option value="low">Nizak prioritet</option>
            </select>
          </div>

          {/* Akcije desno */}
          <div className="col-12 col-md-2 col-xl-4 d-flex flex-wrap justify-content-md-end align-items-center gap-2">
            <span className="text-muted small d-none d-xl-inline me-1">
              Prikazano <strong>{filteredCount}</strong> od {totalCount}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={onResetFilters}
                title="Poništi sve filtere"
              >
                <i className="bi bi-x-circle me-1"></i>
                Očisti
              </button>
            )}

            <button
              type="button"
              className="btn btn-tf-primary btn-sm px-3 py-2 fw-semibold ms-auto ms-md-0"
              onClick={onOpenNewTask}
            >
              <i className="bi bi-plus-lg me-1"></i>
              Novi zadatak
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FilterBar;