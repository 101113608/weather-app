async function getWeather(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&contentType=json`,
      { method: "GET", headers: {}, mode: "cors" },
    );

    if (!response.ok) {
      throw new Error(`getWeather error: ${response.status}`);
    }

    const json = await response.json();
    const weatherObj = {
      searchTerm: json.address,
      searchResult: json.resolvedAddress,
      currentTemp: json.currentConditions.temp,
      conditions: json.currentConditions.conditions,
      description: json.description ? json.description : "",
      forecast: json.days,
    };

    return weatherObj;
  } catch (error) {
    throw new Error(error);
  }
}

function validateWeather(weatherObj) {
  const keys = ['searchTerm', 'searchResult', 'currentTemp', 'feelsLikeTemp', 'conditions', 'description', 'forecast'];

  const missing = Object.keys(weatherObj).filter(key => {
    return keys.includes(key)
  }) === 0;

  if (missing) {
    throw new Error(`validateWeather error: Missing "${missing}"} keys from weatherObj`);
  }

  return true;
}

export { getWeather, validateWeather };
