/** "1 hour", "3 hours" */
export const count = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

/** Average number of weeks in a month. */
export const WEEKS = 52 / 12;
