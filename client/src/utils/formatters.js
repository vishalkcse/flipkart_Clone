export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return `Rs. ${num.toLocaleString('en-IN')}`;
}

export function truncateText(text, maxLength = 50) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
}

export function getExpectedDeliveryDate(daysToAdd = 4) {
  const target = new Date(Date.now() + daysToAdd * 24 * 60 * 60 * 1000);
  return target.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}

export function formatReadableDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export const FALLBACK_PRODUCT_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
      <rect width="320" height="320" fill="#f5f7fa"/>
      <rect x="75" y="65" width="170" height="150" rx="8" fill="#e2e8f0"/>
      <text x="160" y="148" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#64748b">Product Image</text>
      <text x="160" y="250" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#94a3b8">Flipkart Assured Store</text>
    </svg>`
  );

export function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
}
