const roundToTenthPlace = (int) => {
  return Math.round(int * 10) / 10;
}

const convertToCelsius = (fahrenheit) => {
  return roundToTenthPlace(5 / 9 * (fahrenheit - 32));
};

const convertToFahrenheit = (celsius) => {
  return roundToTenthPlace((celsius * 9 / 5) + 32);
};

const capitaliseWord = (str) => {
  return str.split(",").map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
}

const formatDate = (yearMonthDate) => {
  const date = new Date(yearMonthDate);
  let formattedDate = date.toString().split(" ").slice(0, 3);

  [formattedDate[1], formattedDate[2]] = [formattedDate[2], formattedDate[1]];

  formattedDate = formattedDate.join(" ");

  return formattedDate;
}

  export { convertToCelsius, convertToFahrenheit, capitaliseWord, formatDate };