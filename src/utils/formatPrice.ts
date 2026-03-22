export function formatPrice(price: number): string {
  return '\u20A6' + price.toLocaleString('en-NG');
}
