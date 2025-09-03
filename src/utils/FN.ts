const minutesToRound = 10;

export const roundTime = (timeStamp: number): number => {
  const date = new Date(timeStamp);

  const roundedMinutes =
    Math.round(date.getMinutes() / minutesToRound) * minutesToRound;

  date.setMinutes(roundedMinutes);
  date.setSeconds(0, 0);

  return date.getTime();
};

export const roundCurrentTime = (): number => {
  return roundTime(new Date().getTime());
};
