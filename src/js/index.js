import "../styles.css";

import { HomePageComponent } from "./interface/home-page";
import { LocationPageComponent } from "./interface/location-page";
import { getWeather } from "./logic/weather-api";
import { processFormSubmission } from "./logic/form-handling";
import { convertToCelsius, convertToFahrenheit } from "./logic/utility";
import { createLoadingComponent } from "./interface/loading-overlay";
import { createErrorPopupComponent } from "./interface/error-popup";

export let tempMetric = sessionStorage.getItem('tempMetric');

(function () {
  const html = document.querySelector("html");
  const body = document.querySelector("body");
  const homePageComponent = HomePageComponent();
  const loadingComponent = createLoadingComponent();
  const errorPopupComponent = createErrorPopupComponent();


  if (!tempMetric) {
    tempMetric = "C";
    sessionStorage.setItem('tempMetric', tempMetric);
  }

  homePageComponent.render(body);

  body.addEventListener('click', (e) => {
    if (e.target.closest(".header-logo")) {
      homePageComponent.render(body);
    }

    if (e.target.closest('[data-action="temp-metric"]')) {
      tempMetric = tempMetric === "C" ? "F" : "C";
      sessionStorage.setItem('tempMetric', tempMetric);

      const tempButton = document.querySelector('[data-action="temp-metric"]');
      if (!tempButton) {
        throw new Error("LocationPageComponent Error: Could not find 'temp-metric' button");
      }
      tempButton.textContent = `${tempMetric}°`;

      const forecastTemps = document.querySelectorAll(".forecast-card__maxTemp, .forecast-card__minTemp, .location-conditions__degrees");

      const TOTAL_FORECAST_TEMPS = 15;

      if (forecastTemps.length !== TOTAL_FORECAST_TEMPS) {
        throw new Error("LocationPageComponent Error: Missing a forecast temperature");
      }

      forecastTemps.forEach(forecast => {
        let tempInt = forecast.textContent.replace(/[^0-9.-]/g, "");
        let temp = tempMetric === "C"
          ? convertToCelsius(tempInt)
          : convertToFahrenheit(tempInt);

        forecast.textContent = `${temp}°${tempMetric}`;
      });
    }
  });

  body.addEventListener('submit', async (e) => {
    if (e.target.closest('.weather-search, .header-search-bar')) {
      const location = processFormSubmission(e.target).location;

      loadingComponent.render(html);
      loadingComponent.startTimer();
      try {
        const weatherObj = await getWeather(location);
        console.log(weatherObj);
        if (weatherObj) {
          let locationPageComponent = LocationPageComponent();
          locationPageComponent.render(
            {
              containerSelector: "body",
              weatherObj
            });
          return;
        }
        throw new Error("HomePageComponent Error: Unable to retrieve weatherObj");
      } catch (err) {
        console.error(err);
        errorPopupComponent.render(body);
      }
      finally {
        loadingComponent.stopTimer();
        setTimeout(() => {
          loadingComponent.resetTimer();
          loadingComponent.remove();
        }, 1000);
        if (body.querySelector(".error-popup")) {
          setTimeout(() => {
            errorPopupComponent.remove();
          }, 5000)
        }
      }
      return;
    }
  })
})();
