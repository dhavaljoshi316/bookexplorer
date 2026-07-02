const CORE_ENDPOINT = 'https://www.googleapis.com/books/v1/volumes';
const APP_KEY = import.meta.env.VITE_BOOKS_API_KEY;

export const executeCatalogQuery = async ({ title, author, genre }) => {
  let segments = [];
  if (title) segments.push(`intitle:${title}`);
  if (author) segments.push(`inauthor:${author}`);
  if (genre) segments.push(`subject:${genre}`);

  const combinedQuery = segments.join('+');
  if (!combinedQuery) return [];

  const URL = `${CORE_ENDPOINT}?q=${encodeURIComponent(combinedQuery)}&maxResults=20&key=${APP_KEY}`;
  const res = await fetch(URL);
  if (!res.ok) throw new Error('something went wrong !');
  
  const payloadData = await res.json();
  return payloadData.items || [];
};

export const executeItemLookup = async (id) => {
  const URL = `${CORE_ENDPOINT}/${id}?key=${APP_KEY}`;
  const res = await fetch(URL);
  if (!res.ok) throw new Error('something went wrong !');
  return await res.json();
};