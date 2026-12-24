/** What each person can open, in the order of the six parts on the page. */
const access = ["111111", "111000", "010000", "000011"];

export const canSee = (person: number, part: number) =>
  access[person][part] === "1" ? "y1" : "n1";
