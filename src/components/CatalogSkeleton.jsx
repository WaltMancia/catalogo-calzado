const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

function CatalogSkeleton() {
  return (
    <div className="catalog-loading" aria-live="polite" aria-busy="true">
      <div className="catalog-loading__status">
        <span className="catalog-loading__dot" aria-hidden="true" />
        <span>Cargando nuestra colección...</span>
      </div>

      <div className="catalog-grid">
        {SKELETON_ITEMS.map((item) => (
          <div key={item} className="skeleton-card" aria-hidden="true">
            <div className="skeleton-card__media" />
            <div className="skeleton-card__footer">
              <div className="skeleton-card__pill" />
              <div className="skeleton-card__line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CatalogSkeleton;
