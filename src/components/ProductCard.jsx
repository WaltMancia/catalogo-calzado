import { useState } from 'react';

const TECHNICAL_NAME_PATTERN =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|img[_-]?\d+|dsc[_-]?\d+|pxl[_-]?\d+|whatsapp\s+image.*|photo[_-]?\d+|[0-9a-f]{12,})$/i;

function getDisplayTitle(rawName, displayIndex) {
  const fallback = `Modelo #${String(displayIndex + 1).padStart(2, '0')}`;
  if (!rawName || typeof rawName !== 'string') {
    return fallback;
  }

  const cleaned = rawName
    .trim()
    .replace(/\.(jpe?g|png|webp|heic)$/i, '')
    .replace(/[_]+/g, ' ')
    .trim();

  if (!cleaned || TECHNICAL_NAME_PATTERN.test(cleaned)) {
    return fallback;
  }

  return cleaned;
}

function ProductCard({ product, index }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const displayTitle = getDisplayTitle(product.name, index);
  const altText = `${displayTitle} - ${product.category}`;

  return (
    <article className="product-card">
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
      </div>

      <div className="product-card__footer">
        <span className="product-card__category">{product.category}</span>
        <h2 className="product-card__title" title={displayTitle}>
          {displayTitle}
        </h2>
      </div>
    </article>
  );
}

export default ProductCard;
