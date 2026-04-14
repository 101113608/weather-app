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

  h1.classList.add("weather-search__title");
  h1.textContent = `Simply Weather`;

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

export { createHomeDiv };
