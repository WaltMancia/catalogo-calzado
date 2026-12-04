const TECHNICAL_NAME_PATTERN =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|img[_-]?\d+|dsc[_-]?\d+|pxl[_-]?\d+|whatsapp\s+image.*|photo[_-]?\d+|[0-9a-f]{12,})$/i;

export function getDisplayTitle(rawName, displayIndex) {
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

export function getWhatsAppNumber() {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER ?? '';
  return String(raw).replace(/\D/g, '');
}

export function buildWhatsAppOrderUrl(product, displayTitle) {
  const phone = getWhatsAppNumber();
  const category = product?.category || 'Catálogo';
  const imageUrl = product?.imageUrl || '';
  const modelLine = displayTitle ? `Modelo: ${displayTitle}\n` : '';

  const message =
    `¡Hola! Me interesa pedir este calzado de Blooming Store Gt:\n` +
    `• Categoría: ${category}\n` +
    (modelLine ? `• ${modelLine}` : '') +
    (imageUrl ? `• Foto del modelo: ${imageUrl}\n` : '') +
    `\n¿Podrías confirmarme tallas disponibles, por favor?`;

  const encodedText = encodeURIComponent(message);
  return phone
    ? `https://wa.me/${phone}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}
