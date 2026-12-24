/** The shelf of the little shop. `stock` is how many there are, `short` is how a text names it. */
export const shelf = [
  {
    photo: "n-bread",
    name: "Country loaf",
    note: "Baked this morning",
    price: 9,
    stock: 12,
    short: "a country loaf",
  },
  {
    photo: "n-pie",
    name: "Pecan pie",
    note: "Serves eight",
    price: 32,
    stock: 3,
    short: "a pecan pie",
  },
  {
    photo: "n-rolls",
    name: "Cinnamon rolls",
    note: "Box of six",
    price: 18,
    stock: 8,
    short: "a box of cinnamon rolls",
  },
  {
    photo: "n-box",
    name: "Holiday box",
    note: "Twelve cookies",
    price: 46,
    stock: 5,
    short: "a holiday box",
  },
];

/** What is in the basket when the page opens. */
export const basket = [1, 1, 0, 0];

export const shopWords = {
  soldOut: "Sold out",
  few: (n: number) => `Only ${n} left`,
  left: (n: number) => `${n} left`,
  add: (name: string) => `Add ${name} to the basket`,
  more: (name: string) => `One more ${name}`,
  less: (name: string) => `One less ${name}`,
  line: (n: number, price: number) => `${n} x $${price}`,
  pay: (total: string) => `Pay ${total}`,
  paid: (total: string) =>
    `${total} paid by card. The shelf count went down by itself, and Grace has her receipt.`,
  reminder: (things: string) =>
    `Hi Grace, your basket is still here: ${things}. Pick up where you left off: hartley.example/basket`,
  andMore: (first: string, n: number) => (n ? `${first} and ${n} more` : first),
};
