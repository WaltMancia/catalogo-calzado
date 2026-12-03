import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchCatalog } from './services/catalogApi';
import CategoryFilterBar from './components/CategoryFilterBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CatalogSkeleton from './components/CatalogSkeleton';
import './styles/catalog.css';

function formatOwnerName(rawName) {
  if (!rawName || typeof rawName !== 'string') return '';
  return rawName
    .trim()
    .toLowerCase()
    .replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const mainSectionRef = useRef(null);
  const ownerName = formatOwnerName(import.meta.env.VITE_PROPIETARIA);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      try {
        const data = await fetchCatalog();
        if (isCancelled) return;

        const apiProducts = Array.isArray(data?.products) ? data.products : [];
        const apiCategories = Array.isArray(data?.categories)
          ? data.categories.filter((cat) => typeof cat === 'string' && cat.trim().length > 0)
          : [];

        setCategories(Array.from(new Set(apiCategories)));
        setProducts(apiProducts);
        setError(null);
      } catch (err) {
        if (isCancelled) return;
        setError(
          err?.message ||
            'No pudimos conectar con el catálogo. Verifica tu conexión e inténtalo nuevamente.'
        );
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, [reloadCount]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  };

  const handleSelectProduct = useCallback((product, index) => {
    setSelectedItem({ product, index });
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const categoryCounts = useMemo(() => {
    return products.reduce((acc, product) => {
      const category = product.category;
      if (category) {
        acc[category] = (acc[category] || 0) + 1;
      }
      return acc;
    }, {});
  }, [products]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'Todos') {
      return products;
    }
    return products.filter((product) => product.category === activeCategory);
  }, [products, activeCategory]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);

    if (mainSectionRef.current) {
      const rect = mainSectionRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        mainSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const visibleCount = visibleProducts.length;
  const countNoun = visibleCount === 1 ? 'modelo' : 'modelos';

  return (
    <div className="catalog-app">
      <header className="catalog-header">
        <div className="catalog-header__inner">
          <div className="catalog-header__ornament">
            <svg
              className="catalog-header__bow"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 15.2C13.3 11.2 7.5 9.3 6.4 13.1C5.6 15.9 9.9 18.4 15 16.8C15.4 16.6 15.7 16.4 16 16.1C16.3 16.4 16.6 16.6 17 16.8C22.1 18.4 26.4 15.9 25.6 13.1C24.5 9.3 18.7 11.2 16 15.2Z"
                fill="#FFD6DE"
                stroke="#B02A5F"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M14.7 17.3L10.8 23.6M17.3 17.3L21.2 23.6"
                stroke="#B02A5F"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="16" cy="15.8" r="2" fill="#B02A5F" />
            </svg>
            <span>Nueva Colección</span>
          </div>

          <h1 className="catalog-header__title">Catálogo de Calzado</h1>

          {ownerName && (
            <p className="catalog-header__signature">por {ownerName}</p>
          )}

          <p className="catalog-header__subtitle">
            Toca cualquier diseño para verlo en grande o pide tu talla directo por WhatsApp.
          </p>
        </div>
      </header>

      <CategoryFilterBar
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        categoryCounts={categoryCounts}
        totalCount={products.length}
        isLoading={isLoading}
      />

      <main ref={mainSectionRef} className="catalog-main">
        {isLoading ? (
          <CatalogSkeleton />
        ) : error ? (
          <section className="catalog-state" role="alert">
            <div className="catalog-state__icon" aria-hidden="true">
              ♡
            </div>
            <h2 className="catalog-state__title">¡Ups! Problema de conexión</h2>
            <p className="catalog-state__message">{error}</p>
            <button
              type="button"
              className="catalog-state__btn"
              onClick={handleRetry}
            >
              Reintentar
            </button>
          </section>
        ) : (
          <>
            <div className="catalog-toolbar">
              <p className="catalog-counter" aria-live="polite">
                <span className="catalog-counter__sparkle" aria-hidden="true">
                  ✦
                </span>
                <span>
                  Mostrando{' '}
                  <strong className="catalog-counter__number">{visibleCount}</strong>{' '}
                  {countNoun}
                  {activeCategory !== 'Todos' && (
                    <>
                      {' '}
                      en{' '}
                      <span className="catalog-counter__category">{activeCategory}</span>
                    </>
                  )}
                </span>
              </p>

              {activeCategory !== 'Todos' && (
                <button
                  type="button"
                  className="catalog-toolbar__reset"
                  onClick={() => handleSelectCategory('Todos')}
                >
                  Ver todos ({products.length})
                </button>
              )}
            </div>

            {visibleProducts.length === 0 ? (
              <section className="catalog-state">
                <div className="catalog-state__icon" aria-hidden="true">
                  🎀
                </div>
                <h2 className="catalog-state__title">Sin modelos en esta categoría</h2>
                <p className="catalog-state__message">
                  Por el momento no hay diseños disponibles en{' '}
                  <strong>{activeCategory}</strong>. Explora el resto de nuestra colección.
                </p>
                <button
                  type="button"
                  className="catalog-state__btn"
                  onClick={() => handleSelectCategory('Todos')}
                >
                  Ver todo el catálogo
                </button>
              </section>
            ) : (
              <section
                className="catalog-grid"
                aria-label={`Galería de calzado: ${activeCategory}`}
              >
                {visibleProducts.map((product, index) => (
                  <ProductCard
                    key={product.id ?? `${product.name}-${index}`}
                    product={product}
                    index={index}
                    onSelect={handleSelectProduct}
                  />
                ))}
              </section>
            )}
          </>
        )}
      </main>

      <footer className="catalog-footer">
        <p className="catalog-footer__brand">
          Catálogo de Calzado{ownerName ? ` · ${ownerName}` : ''}
        </p>
        <p className="catalog-footer__note">
          Modelos actualizados directamente desde nuestra colección
        </p>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          title="Volver arriba"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 19V5M12 5L6 11M12 5L18 11"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {selectedItem && (
        <ProductModal
          key={selectedItem.product.id ?? selectedItem.index}
          product={selectedItem.product}
          productIndex={selectedItem.index}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
