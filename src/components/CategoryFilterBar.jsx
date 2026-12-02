import { useRef } from 'react';

function CategoryFilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  categoryCounts,
  totalCount,
  isLoading,
}) {
  const scrollContainerRef = useRef(null);

  const handleClick = (category, event) => {
    onSelectCategory(category);
    if (event.currentTarget && typeof event.currentTarget.scrollIntoView === 'function') {
      event.currentTarget.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <nav className="filter-bar" aria-label="Filtrar calzado por categoría">
      <div className="filter-bar__inner">
        <div
          ref={scrollContainerRef}
          className="filter-bar__scroller"
          role="tablist"
          aria-label="Categorías del catálogo"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'Todos'}
            className={`filter-pill ${activeCategory === 'Todos' ? 'filter-pill--active' : ''}`}
            onClick={(event) => handleClick('Todos', event)}
            disabled={isLoading}
          >
            <span className="filter-pill__label">Todos</span>
            {!isLoading && (
              <span className="filter-pill__count" aria-hidden="true">
                {totalCount}
              </span>
            )}
          </button>

          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                onClick={(event) => handleClick(category, event)}
                disabled={isLoading}
              >
                <span className="filter-pill__label">{category}</span>
                {!isLoading && (
                  <span className="filter-pill__count" aria-hidden="true">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default CategoryFilterBar;
