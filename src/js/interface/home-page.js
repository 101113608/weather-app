import weatherIcon from "../../images/icons/general-ico/logo-512x512.png";

export function HomePageComponent() {
  let container = null;

  const render = (containerSelector) => {
    container = containerSelector instanceof Node ? containerSelector : document.querySelector(containerSelector);

    if (!container) {
      throw new Error("HomePageComponent Error: Missing argument to render component.");
    }

    const component = createHomeDiv();

    if (container.hasChildNodes()) {
      container.replaceChildren();
    }

    container.append(component);

    return component;
  };

  return {
    render,
  };
}

function createHomeDiv() {
  const div = document.createElement("div");
  div.classList.add("home");

  const weatherSearchForm = createWeatherSearchForm();

  div.append(weatherSearchForm);

  return div;
}

function createWeatherSearchForm() {
  const form = document.createElement("form");

  form.classList.add("weather-search");
  form.setAttribute("action", "/");
  form.setAttribute("method", "GET");
  form.setAttribute("onsubmit", "event.preventDefault()");

  const title = createWeatherSearchTitle();
  const formSection = createWeatherSearchSection();
  const submitBtn = createWeatherSearchButton();

  form.append(title, formSection, submitBtn);

  return form;
}

function createWeatherSearchTitle() {
  const h1 = document.createElement("h1");
  const img = document.createElement("img");

  img.classList.add("weather-search__icon");
  img.setAttribute("src", weatherIcon);
  img.setAttribute("alt", "weather app logo");
  img.setAttribute("width", "72");
  img.setAttribute("height", "72");

  h1.append(img, `Simply Weather`);
  h1.classList.add("weather-search__title");

  return h1;
}

function createWeatherSearchSection() {
  const div = document.createElement("div");
  div.classList.add("weather-search__section");

  const label = createWeatherSearchLabel();
  const input = createWeatherSearchInput();

  div.append(label, input);

  return div;
}

function createWeatherSearchLabel() {
  const label = document.createElement("label");

  label.setAttribute("for", "location");
  label.classList.add("weather-search__label");
  label.textContent = `Search location`;

  return label;
}

function createWeatherSearchInput() {
  const textInput = document.createElement("input");

  textInput.setAttribute("type", "text");
  textInput.setAttribute("name", "location");
  textInput.setAttribute("id", "location");
  textInput.setAttribute("required", "");
  textInput.classList.add("weather-search__input");

  return textInput;
}

function createWeatherSearchButton() {
  const button = document.createElement("button");

  button.setAttribute("type", "submit");
  button.classList.add("weather-search__submit");
  button.textContent = `Search`;

  return button;
}