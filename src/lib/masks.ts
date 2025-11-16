export const maskDocument = (mask: string, value: string) => {
  const sanitizeValue = mask.includes("A")
    ? value.replace(/[^a-zA-Z0-9]/g, "")
    : value.replace(/\D/g, "");

  const maskArray = mask.split("");

  let formattedValue = "";

  let valueIndex = 0;

  maskArray.forEach((char) => {
    if (valueIndex >= sanitizeValue.length) {
      return;
    }

    if (char === "X" || char === "A") {
      formattedValue += sanitizeValue[valueIndex];
      valueIndex++;
    } else {
      formattedValue += char;
    }
  });

  return formattedValue;
};

export const unmask = (value: string) => value.replace(/[^a-zA-Z0-9]/g, "");

export const removeSpecialCharacteres = (value: string) => {
  return value.replace(/[^a-zA-Z0-9]/g, "").replace(/\D/g, "");
};

export const sanitizeFloatNumber = (value: string) => {
  return value.replace(/[^0-9-]/g, "");
};

export const formatToTwoDecimalPlaces = (value: string) => {
  const number = parseFloat(value) / 100;
  return number.toFixed(2);
};

export function currencyBrl(value: string, maskDynamic = true) {
  const valueFormatted = sanitizeFloatNumber(value);
  const valueNumber = maskDynamic
    ? formatToTwoDecimalPlaces(valueFormatted)
    : parseFloat(value).toFixed(2);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(valueNumber));
}

export const maskCurrencyInput = (value: number): string =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export const unmaskCurrency = (value: string): number => {
  const numbers = value.replace(/\D/g, "");
  if (!numbers) {
    return 0;
  }
  return parseFloat(numbers) / 100;
};
