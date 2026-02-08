export function loadCategories() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Labubu" },
        { name: "Skullpanda" },
        { name: "Nyota" },
        { name: "Hirono" },
        { name: "Sonny Angel" }
      ]);
    }, 2000);
  });
}