import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppOrderUrl, getDisplayTitle } from '../utils/productHelpers';
import WhatsAppIcon from './WhatsAppIcon';

function ProductModal({ product, productIndex, onClose }) {
  const closeButtonRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!product) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const displayTitle = getDisplayTitle(product.name, productIndex);
  const whatsappUrl = buildWhatsAppOrderUrl(product, displayTitle);
  const altText = `${displayTitle} - ${product.category}`;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="product-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={handleBackdropClick}
    >
      <div className="product-modal__dialog">
        <button
          ref={closeButtonRef}
          type="button"
          className="product-modal__close"
          onClick={onClose}
          aria-label="Cerrar vista previa"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="product-modal__media">
          {!imageLoaded && !imageError && (
            <div className="product-card__shimmer" aria-hidden="true" />
          )}

          {imageError ? (
            <div className="product-card__fallback" role="img" aria-label={altText}>
              <span className="product-card__fallback-text">Imagen no disponible</span>
            </div>
          ) : (
            <img
              src={product.imageUrl}
              alt={altText}
              decoding="async"
              referrerPolicy="no-referrer"
              className={`product-modal__img ${imageLoaded ? 'product-modal__img--loaded' : ''}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(true);
              }}
            />
          )}
        </div>

        <div className="product-modal__details">
          <div className="product-modal__info">
            <span className="product-modal__category">{product.category}</span>
            <h2 id="product-modal-title" className="product-modal__title">
              {displayTitle}
            </h2>
            <p className="product-modal__hint">
              Consulta disponibilidad de tallas y colores directamente por WhatsApp enviando esta ficha.
            </p>
          </div>

          <div className="product-modal__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn whatsapp-btn--modal"
            >
              <WhatsAppIcon className="whatsapp-btn__icon" />
              <span>Pedir por WhatsApp</span>
            </a>

            <button
              type="button"
              className="product-modal__secondary-close"
              onClick={onClose}
            >
              Seguir viendo el catálogo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
