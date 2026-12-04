const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

function CatalogSkeleton() {
  return (
    <div
      className="catalog-loading"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Cargando catálogo de Blooming Store Gt"
    >
      <span className="sr-only">Cargando modelos del catálogo...</span>

      <div className="catalog-loading__toolbar" aria-hidden="true">
        <div className="skeleton-shimmer skeleton-toolbar-pill" />
      </div>

      <div className="catalog-grid">
        {SKELETON_ITEMS.map((item) => (
          <div key={item} className="skeleton-card" aria-hidden="true">
            <div className="skeleton-card__media skeleton-shimmer" />
            <div className="skeleton-card__footer">
              <div className="skeleton-card__pill skeleton-shimmer" />
              <div className="skeleton-card__line skeleton-shimmer" />
              <div className="skeleton-card__btn skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CatalogSkeleton;
