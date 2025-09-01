// Simple, reusable debounce (no JSX here, so .js is correct)
export default function debounce(fn, delay) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}
