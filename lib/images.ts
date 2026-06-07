// Helper to build optimized Unsplash URLs. If any image 404s, <SafeImage>
// gracefully swaps to a themed gradient fallback, so the layout never breaks.
export const u = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Curated public photo pools (weddings, decor, celebrations, family).
export const photoPool = {
  wedding: [
    "photo-1519225421980-715cb0215aed",
    "photo-1469371670807-013ccf25f16a",
    "photo-1465495976277-4387d4b0b4c6",
    "photo-1522673607200-164d1b6ce486",
    "photo-1583939003579-730e3918a45a",
    "photo-1606216794074-735e91aa2c92",
  ],
  flowers: [
    "photo-1490750967868-88aa4486c946",
    "photo-1519378058457-4c29a0a2efac",
    "photo-1487530811176-3780de880c2d",
    "photo-1457089328109-e5d9bd499191",
  ],
  banquet: [
    "photo-1530103862676-de8c9debad1d",
    "photo-1464366400600-7168b8af9bc3",
    "photo-1519671482749-fd09be7ccebf",
    "photo-1478146896981-b80fe463b330",
  ],
  baby: [
    "photo-1519689680058-324335c77eba",
    "photo-1555252333-9f8e92e65df9",
    "photo-1492725764893-90b379c2b6e7",
  ],
  party: [
    "photo-1530023367847-a683933f4172",
    "photo-1513151233558-d860c5398176",
    "photo-1492684223066-81342ee5ff30",
  ],
};
