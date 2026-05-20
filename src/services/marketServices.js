
// Use of promise, hardcoded data, and setTimeout to simulate a delay of 2s when loading categories
export function loadCategories() {
  const categories = [
    { name: "Gaming" },
    { name: "Software" },
    { name: "Music" },
    { name: "Sports" },
    { name: "Technology" },
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories);
    }, 2000);
  });
}