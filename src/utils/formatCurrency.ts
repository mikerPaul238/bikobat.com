export default function formatCurrency(
  number: number,
  country: string = "en-US",
  minimumFractionDigits: number = 0,
  maximumFractionDigits: number = 2,
) {
  const options = {
    minimumFractionDigits,
    maximumFractionDigits,
  };

  const fixedNumber = parseFloat(number.toFixed(2));

  return fixedNumber.toLocaleString(country, options);
}
