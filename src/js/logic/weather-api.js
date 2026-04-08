async function getWeather(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&contentType=json`,
      { method: "GET", headers: {}, mode: "cors" },
    );

    if (!response.ok) {
      throw new Error(response.status);
    }

    const json = await response.json();
    const weatherObj = {
      searchTerm: json.address,
      searchResult: json.resolvedAddress,
      currentTemp: json.currentConditions.temp,
      feelsLikeTemp: json.currentConditions.feelslike,
      conditions: json.currentConditions.conditions,
      description: json.description ? json.description : "",
      forecast: json.days,
    };

    return weatherObj;
  } catch (error) {
    throw new Error(error);
  }
}

export { getWeather };
