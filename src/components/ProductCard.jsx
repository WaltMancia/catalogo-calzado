import { useState } from 'react';
import { buildWhatsAppOrderUrl, getDisplayTitle } from '../utils/productHelpers';
import WhatsAppIcon from './WhatsAppIcon';

function ProductCard({ product, index, onSelect }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const displayTitle = getDisplayTitle(product.name, index);
  const altText = `${displayTitle} - ${product.category}`;
  const whatsappUrl = buildWhatsAppOrderUrl(product, displayTitle);

  return (
    <article className="product-card">
      <button
        type="button"
        className="product-card__trigger"
        onClick={() => onSelect?.(product, index)}
        aria-label={`Ver vista previa de ${displayTitle} en ${product.category}`}
      >
        <div className="product-card__media">
          {!imageLoaded && !imageError && (
            <div className="product-card__shimmer" aria-hidden="true" />
          )}

          {imageError ? (
            <div className="product-card__fallback" role="img" aria-label={altText}>
              <svg
                className="product-card__fallback-icon"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M24 23C20.2 17.5 12 15 10.5 20.2C9.4 24 15.4 27.6 22.5 25.3C23.1 25.1 23.6 24.8 24 24.3C24.4 24.8 24.9 25.1 25.5 25.3C32.6 27.6 38.6 24 37.5 20.2C36 15 27.8 17.5 24 23Z"
                  fill="#FFD6DE"
                  stroke="#B02A5F"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M22.2 26L16.5 35M25.8 26L31.5 35"
                  stroke="#B02A5F"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="24" r="2.7" fill="#B02A5F" />
              </svg>
              <span className="product-card__fallback-text">Imagen no disponible</span>
            </div>
          ) : (
            <img
              src={product.imageUrl}
              alt={altText}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`product-card__img ${imageLoaded ? 'product-card__img--loaded' : ''}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(true);
              }}
            />
          )}

          <span className="product-card__zoom-badge" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.1" />
              <path
                d="M20 20L16.2 16.2M11 8V14M8 11H14"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <h2 className="product-card__title" title={displayTitle}>
            {displayTitle}
          </h2>
        </div>
      </button>

      <div className="product-card__actions">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn whatsapp-btn--card"
          aria-label={`Pedir ${displayTitle} por WhatsApp`}
        >
          <WhatsAppIcon className="whatsapp-btn__icon" />
          <span>Pedir por WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export default ProductCard;
