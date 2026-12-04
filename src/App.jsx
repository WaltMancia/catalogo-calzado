import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchCatalog } from './services/catalogApi';
import CategoryFilterBar from './components/CategoryFilterBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CatalogSkeleton from './components/CatalogSkeleton';
import './styles/catalog.css';

const STORE_NAME = 'Blooming Store Gt';
const DEFAULT_OWNER = 'María Fernanda';

function formatOwnerName(rawName) {
  if (!rawName || typeof rawName !== 'string') return DEFAULT_OWNER;
  const trimmed = rawName.trim();
  if (!trimmed) return DEFAULT_OWNER;

  const formatted = trimmed
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return formatted.replace(/^Maria\b/, 'María');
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
          <div className="catalog-header__logo-wrap">
            <img
              src="/logo.png"
              alt={`Logo de ${STORE_NAME}`}
              width="120"
              height="120"
              className="catalog-header__logo"
            />
          </div>

          <h1 className="catalog-header__title">{STORE_NAME}</h1>

          <p className="catalog-header__signature">por {ownerName}</p>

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
        <div className="catalog-footer__brand-row">
          <img
            src="/logo.png"
            alt=""
            width="32"
            height="32"
            className="catalog-footer__logo"
            aria-hidden="true"
          />
          <p className="catalog-footer__brand">{STORE_NAME}</p>
        </div>
        <p className="catalog-footer__love">Hecho con ❤️ por {ownerName}</p>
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
