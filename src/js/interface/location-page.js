import { capitaliseWord, convertToFahrenheit, formatDate } from "../logic/utility";
import { tempMetric } from "../index";
import { getWeatherBackground, getWeatherIcon } from "../logic/weather-assets";
import { validateWeather } from "../logic/weather-api";
import weatherAppIcon from "../../images/icons/general-ico/logo-512x512.png";
import searchIcon from "../../images/icons/general-ico/search_24dp.svg";
import locationIcon from "../../images/icons/general-ico/location_on_24dp.svg";
import attributeIcon from "../../images/icons/general-ico/attribution_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"

export function LocationPageComponent() {
  let container = null;

  const render = ({ containerSelector, weatherObj }) => {
    container = containerSelector instanceof Node ? containerSelector : document.querySelector(`${containerSelector}`);

    if (!containerSelector || !weatherObj) {
      throw new Error("LocationPageComponent Error: Missing argument(s) for rendering component.");
    }

    if (!validateWeather(weatherObj)) {
      throw new Error("LocationPageComponent Error: weatherObj is not valid ");
    }

    const component = createLocationDiv(weatherObj);

    if (container.hasChildNodes()) {
      container.replaceChildren();
    }

    container.append(component);
    return component;
  }

  return {
    render
  }
}

// DOM Generation

function createLocationDiv(weatherObj) {
  const div = document.createElement("div");

  div.classList.add("location");
  div.style.backgroundImage = `url(${getWeatherBackground(weatherObj.conditions).filePath})`;

  const header = createLocationHeader();
  const main = createLocationMain(weatherObj);

  div.append(header, main);

  return div;
}

function createLocationHeader() {
  const header = document.createElement("header");
  header.classList.add("location-header");

  const logo = createHeaderLogo();
  const menu = createHeaderMenu();

  header.append(logo, menu);

  return header;
}

// Header logo

function createHeaderLogo() {
  const a = document.createElement("a");
  a.classList.add("header-logo");
  a.setAttribute("href", "#");

  const icon = createLogoIcon();
  const text = createLogoText();

  a.append(icon, text);

  return a;
}

function createLogoIcon() {
  const img = document.createElement("img");
  img.classList.add("header-logo__icon");
  img.setAttribute("src", weatherAppIcon);
  img.setAttribute("width", "48");
  img.setAttribute("height", "48");
  img.setAttribute("alt", "simply weather logo");

  return img;
}

function createLogoText() {
  const h1 = document.createElement("h1");
  h1.classList.add("header-logo__text");
  h1.textContent = "Simply Weather";

  return h1;
}

// Header Menu

function createHeaderMenu() {
  const div = document.createElement("div");
  div.classList.add("header-menu");

  const convertDegreesButton = createConvertDegreesButton();
  const searchBar = createHeaderSearchForm();

  div.append(convertDegreesButton, searchBar);

  return div;
}

function createConvertDegreesButton() {
  const button = document.createElement("button");
  button.classList.add("header-menu__button");
  button.setAttribute("type", "button");
  button.textContent = `${tempMetric}°`;
  button.setAttribute("data-action", "temp-metric");

  return button;
}

function createHeaderSearchForm() {
  const form = document.createElement("form");
  form.classList.add("header-search-bar");
  form.setAttribute("action", "/");
  form.setAttribute("method", "GET");
  form.setAttribute("onsubmit", "event.preventDefault()");

  const input = createHeaderSearchInput();
  const button = createHeaderSearchButton();

  form.append(input, button);
  return form;
}

function createHeaderSearchInput() {
  const input = document.createElement("input");

  input.setAttribute("type", "text");
  input.setAttribute("placeholder", "Search location");
  input.setAttribute("aria-label", "search location");
  input.setAttribute("required", "");
  input.setAttribute("name", "location");
  input.classList.add("header-search-bar__input");

  return input;
}

function createHeaderSearchButton() {
  const button = document.createElement("button");

  button.setAttribute("aria-label", "search location button");
  button.setAttribute("type", "submit");
  button.classList.add("header-search-bar__button");

  const img = createHeaderSearchButtonIcon();
  button.append(img);

  return button;
}

function createHeaderSearchButtonIcon() {
  const img = document.createElement("img");

  img.setAttribute("src", searchIcon);
  img.setAttribute("alt", "search icon");
  img.classList.add("header-search-bar__icon");

  return img;
}

// Main

function createLocationMain(weatherObj) {
  const main = document.createElement("main");
  const locationInfoDiv = createLocationInfoDiv(weatherObj);
  const miscInfoDiv = createMiscInfoDiv(
    {
      searchedTerm: weatherObj.searchTerm,
      conditions: weatherObj.conditions,
    }
  );

  main.classList.add("location-main");

  main.append(locationInfoDiv, miscInfoDiv);

  return main;
}

// Location Div

function createLocationInfoDiv(weatherObj) {
  const div = document.createElement("div");
  div.classList.add("location-info");

  const conditions = createLocationConditionsDiv(weatherObj);
  const forecast = createLocationForecast(weatherObj);

  div.append(conditions, forecast);

  return div;
}

function createLocationConditionsDiv(weatherObj) {
  const div = document.createElement("div");
  div.classList.add("location-conditions");

  const city = document.createElement("h1");
  city.classList.add("location-conditions__city");
  city.textContent = `${capitaliseWord(weatherObj.searchResult)}`;

  const precis = document.createElement("h2");
  precis.classList.add("location-conditions__precis");
  precis.textContent = `${weatherObj.conditions}`;

  const temp = createLocationConditionsTempDiv(weatherObj);

  const situation = document.createElement("p");
  situation.classList.add("location-conditions__situation");
  situation.textContent = `${weatherObj.description}`;

  div.append(city, precis, temp, situation);

  return div;
}

function createLocationConditionsTempDiv(weatherObj) {
  const div = document.createElement("div");
  div.classList.add("location-conditions__temp");

  const icon = createLocationConditionsIcon(weatherObj);
  const degreesText = document.createElement("h2");

  weatherObj.currentTemp = tempMetric === "C"
    ? weatherObj.currentTemp
    : convertToFahrenheit(weatherObj.currentTemp);

  degreesText.classList.add("location-conditions__degrees");
  degreesText.textContent = `${weatherObj.currentTemp}°${tempMetric}`;

  div.append(icon, degreesText);

  return div;
}


function createLocationConditionsIcon(weatherObj) {
  const img = document.createElement("img");

  img.classList.add("location-conditions__icon");

  img.setAttribute("src", getWeatherIcon(weatherObj.conditions));
  img.setAttribute("alt", "location conditions icon");
  img.setAttribute("width", "50");
  img.setAttribute("height", "50");

  return img;
}

function createLocationForecast(weatherObj) {
  const WEEK_FORECAST_COUNT = 7;
  const div = document.createElement("div");

  div.classList.add("location-forecast");

  for (let i = 0; i < WEEK_FORECAST_COUNT; i++) {
    div.append(createForecastCard(weatherObj.forecast[i]));
  }

  return div;
}

function createForecastCard(forecast) {
  const div = document.createElement("div");
  const icon = createForecastCardIcon(forecast)
  const dateText = document.createElement("p");
  const maxTempText = document.createElement("p");
  const minTempText = document.createElement("p");

  dateText.classList.add("forecast-card__date");
  maxTempText.classList.add("forecast-card__maxTemp");
  minTempText.classList.add("forecast-card__minTemp");

  forecast.tempmax = tempMetric === "C"
    ? forecast.tempmax
    : convertToFahrenheit(forecast.tempmax);

  forecast.tempmin = tempMetric === "C"
    ? forecast.tempmin
    : convertToFahrenheit(forecast.tempmin);

  dateText.textContent = formatDate(forecast.datetime);
  maxTempText.textContent = `${forecast.tempmax}°${tempMetric}`;
  minTempText.textContent = `${forecast.tempmin}°${tempMetric}`;

  div.classList.add("forecast-card");
  div.append(icon, dateText, maxTempText, minTempText);

  return div;
}

function createForecastCardIcon(forecast) {
  const img = document.createElement("img");

  img.classList.add("forecast-card__icon");
  img.setAttribute("src", getWeatherIcon(forecast.conditions));
  img.setAttribute("alt", "weather forecast icon");
  img.setAttribute("width", "50");
  img.setAttribute("height", "50");

  return img;
}

// Misc Div

function createMiscInfoDiv({ searchedTerm, conditions }) {
  const miscInfoDiv = document.createElement("div");
  const searchedTermDiv = createSearchedTermDiv(searchedTerm);
  const imageAttrDiv = createImageAttribution(conditions);

  miscInfoDiv.classList.add("misc-info");
  miscInfoDiv.append(searchedTermDiv, imageAttrDiv);

  return miscInfoDiv;
}

function createSearchedTermDiv(searchedTerm) {
  const div = document.createElement("div");
  div.classList.add("search-term");

  const icon = createSearchedTermIcon();
  const text = createSearchedTermText(searchedTerm);

  div.append(icon, text);

  return div;
}

function createSearchedTermIcon() {
  const img = document.createElement("img");

  img.classList.add("search-term__icon");
  img.setAttribute("src", locationIcon);
  img.setAttribute("alt", "searched term icon");
  img.setAttribute("width", "24");
  img.setAttribute("height", "24");

  return img;
}

function createSearchedTermText(searchedTerm) {
  const p = document.createElement("p");

  p.classList.add("search-term__text");
  p.textContent = `Searched term: '${searchedTerm}'`;

  return p;
}

function createImageAttribution(conditions) {
  const div = document.createElement("div");
  div.classList.add("image-attr");

  const img = createImageAttributionIcon();
  const imgData = getWeatherBackground(conditions);
  const p = createImageAttributionText(imgData);

  div.append(img, p);

  return div;
}

function createImageAttributionText(imgData) {
  const p = document.createElement("p");
  const imgAnchor = document.createElement("a");
  const authorAnchor = document.createElement("a");

  p.classList.add("image-attr__text");

  imgAnchor.setAttribute("href", imgData.imgUrl);
  imgAnchor.setAttribute("target", "_blank");
  imgAnchor.setAttribute("rel", "noopener noreferrer");
  imgAnchor.textContent = `${imgData.imgName}`;

  authorAnchor.setAttribute("href", imgData.authorUrl);
  authorAnchor.setAttribute("target", "_blank");
  authorAnchor.setAttribute("rel", "noopener noreferrer");
  authorAnchor.textContent = `${imgData.authorName}`;

  p.append(`BG: `, imgAnchor, ` by `, authorAnchor)

  return p;
}

function createImageAttributionIcon() {
  const img = document.createElement("img");

  img.setAttribute("src", attributeIcon);
  img.setAttribute("alt", "location logo");
  img.setAttribute("width", "24");
  img.setAttribute("height", "24");

  img.classList.add("image-attr__icon");

  return img;
}