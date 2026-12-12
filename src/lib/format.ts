/** "1" as "01": counters across the site always have two digits. */
export const twoDigits = (value: number) => String(value).padStart(2, "0");
