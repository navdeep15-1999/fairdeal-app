const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
const inr2 = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const rupees = (n: number) => `₹${inr.format(Math.round(n))}`;
export const rupeesPrecise = (n: number) => `₹${inr2.format(n)}`;
export const percentOff = (mrp: number, price: number) => Math.round(((mrp - price) / mrp) * 100);
export const perUnit = (price: number, units: number) => rupeesPrecise(price / units);
export const compact = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`);
