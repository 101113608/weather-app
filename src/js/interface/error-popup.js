import closeIcon from "../../images/icons/general-ico/xmark.svg";
import errorIcon from "../../images/icons/general-ico/xmark-circle-solid.svg";

export function createErrorPopupComponent() {
  const component = createErrorPopupDiv();
  let container = null;

  const render = (containerSelector) => {
    container = containerSelector instanceof Node ? containerSelector : document.querySelector(`${containerSelector}`);

    if (!container) {
      throw new Error("ErrorPopupComponent Error: Missing argument to render component.");
    }

    bindEvents();
    container.append(component);

    return;
  }

  const remove = () => {
    if (container.contains(component)) {
      container.removeChild(component);
    }
    return;
  }

  const bindEvents = () => {
    container.addEventListener('click', (e) => {
      if(e.target.closest('.close-icon')) {
        remove();
      }
    })
  }

  return {
    render,
    remove,
  }
}

function createErrorPopupDiv() {
  const div = document.createElement("div");
  const errorContainer = createErrorContainer();
  const closeIcon = createCloseIcon();

  div.classList.add("error-popup");

  div.append(errorContainer, closeIcon);

  return div;
}

function createErrorContainer() {
  const div = document.createElement("div");
  const errorIcon = createErrorIcon();
  const errorText = createErrorText();

  div.classList.add("error-container");
  div.append(errorIcon, errorText);

  return div;
}

function createErrorIcon() {
  const img = document.createElement("img");

  img.setAttribute("src", errorIcon);
  img.setAttribute("alt", "error icon");
  img.setAttribute("height", "48");
  img.setAttribute("width", "48");

  img.classList.add("error-icon");

  return img;
}

function createErrorText() {
  const div = document.createElement("div");
  const h3 = document.createElement("h3");
  const p = document.createElement("p");

  div.classList.add("error-text");
  h3.classList.add("error-title");
  p.classList.add("error-msg");

  h3.textContent = "Error";
  p.textContent = "The requested location was not found";

  div.append(h3, p);

  return div;
}

function createCloseIcon() {
  const img = document.createElement("img");

  img.setAttribute("src", closeIcon);
  img.setAttribute("alt", "close icon");

  img.classList.add("close-icon");

  return img;
}