const API_URL = import.meta.env.VITE_CATALOG_API_URL;

export async function fetchCatalog() {
  if (!API_URL) {
    throw new Error("Falta definir VITE_CATALOG_API_URL en .env.local");
  }

  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("No se pudo cargar el catálogo desde Google Drive");
  }

  return response.json();
}