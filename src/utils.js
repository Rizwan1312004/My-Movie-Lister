export const average = (arr) =>
  arr.length > 0 ? arr.reduce((acc, cur) => acc + cur, 0) / arr.length : 0;

export const sum = (arr) => arr.reduce((acc, cur) => acc + cur, 0);
