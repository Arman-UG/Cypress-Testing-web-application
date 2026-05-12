export const fakeDelay = (ms = 1000) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const fakeDelayMs = (min = 500, max = 2000) => {
  const delay = Math.random() * (max - min) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};
