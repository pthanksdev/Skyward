export const cToF = (c: number) => Math.round((c * 9) / 5 + 32);

export const formatTemp = (temp: number, unit: 'celsius' | 'fahrenheit') => {
  if (unit === 'fahrenheit') return cToF(temp);
  return Math.round(temp);
};
