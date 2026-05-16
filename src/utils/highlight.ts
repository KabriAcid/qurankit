export function highlightText(text: string, query: string): string {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

export function sanitizeQuery(query: string): string {
  return query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
