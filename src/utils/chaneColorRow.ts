export const changeColorRow = (id: number) => {
  if (id <= 5) {
    return `linear-gradient(to right, #18191F ${100 - id * 10}%, #0C0D13 ${
      id * 10
    }%)`;
  }
  if (id > 5 && id <= 10) {
    return `linear-gradient(to left, #0C0D13 ${id * 10}%, #18191F ${
      100 - id * 10
    }%)`;
  }
  return "#0C0D13";
};
