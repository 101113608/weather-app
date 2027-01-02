/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 474
(module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `// extracted by mini-css-extract-plugin
export {};`, "",{"version":3,"sources":["webpack://./src/styles.css"],"names":[],"mappings":"AAAA;QACS,CAAA","sourcesContent":["// extracted by mini-css-extract-plugin\nexport {};"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 314
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ 354
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ 72
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ 659
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ 540
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ 56
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ 825
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ 113
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  l: () => (/* binding */ tempMetric)
});

// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(72);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(825);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(659);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(56);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(540);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(113);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./src/styles.css
var styles = __webpack_require__(474);
;// ./src/styles.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(styles/* default */.A, options);




       /* harmony default export */ const src_styles = (styles/* default */.A && styles/* default */.A.locals ? styles/* default */.A.locals : undefined);

;// ./src/images/icons/general-ico/logo-512x512.png
const logo_512x512_namespaceObject = __webpack_require__.p + "566f9fb94c30668700f7.png";
;// ./src/js/interface/home-page.js


function HomePageComponent() {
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
  img.setAttribute("src", logo_512x512_namespaceObject);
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
;// ./src/js/logic/utility.js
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

  
;// ./src/images/icons/weather-ico/sun-light.svg
const sun_light_namespaceObject = __webpack_require__.p + "761792a52c897d11eb5f.svg";
;// ./src/images/icons/weather-ico/cloud.svg
const cloud_namespaceObject = __webpack_require__.p + "c92edcd4ace84cd15e9c.svg";
;// ./src/images/icons/weather-ico/rain.svg
const rain_namespaceObject = __webpack_require__.p + "46f83915b5143ee74cd9.svg";
;// ./src/images/icons/weather-ico/snow-flake.svg
const snow_flake_namespaceObject = __webpack_require__.p + "1f0437b966e788933e81.svg";
;// ./src/images/icons/weather-ico/wind.svg
const wind_namespaceObject = __webpack_require__.p + "8bcb0fe341b19901f59b.svg";
;// ./src/images/icons/weather-ico/fog.svg
const fog_namespaceObject = __webpack_require__.p + "ff6cfd20ade8d52490b4.svg";
;// ./src/images/backgrounds/sunny-bg.jpg
const sunny_bg_namespaceObject = __webpack_require__.p + "a8c18bb6f1d811da3221.jpg";
;// ./src/images/backgrounds/cloudy-bg.jpg
const cloudy_bg_namespaceObject = __webpack_require__.p + "658b2f441e3fd1cff900.jpg";
;// ./src/images/backgrounds/rain-bg.jpg
const rain_bg_namespaceObject = __webpack_require__.p + "9d3e7154378bee8d133c.jpg";
;// ./src/images/backgrounds/snow-bg.jpg
const snow_bg_namespaceObject = __webpack_require__.p + "0d87ee31c9929e50611b.jpg";
;// ./src/images/backgrounds/windy-bg.jpg
const windy_bg_namespaceObject = __webpack_require__.p + "46de756eed2b22ab4485.jpg";
;// ./src/images/backgrounds/fog-bg.jpg
const fog_bg_namespaceObject = __webpack_require__.p + "628ab2368d0fd0ca0e80.jpg";
;// ./src/js/logic/asset-data.js
class ImageData {
  constructor({filePath, imgName, imgUrl, authorName, authorUrl }) {
    this.filePath = filePath;
    this.imgName = imgName;
    this.imgUrl = imgUrl;
    this.authorName = authorName;
    this.authorUrl = authorUrl;
  }
}
;// ./src/js/logic/weather-assets.js















const weatherConditions = {
  sun: ["sunny", "clear", "fair"],
  cloud: ["cloudy", "overcast"],
  rain: ["rain", "drizzle", "shower", "thunder", "storm", "lightning", "sprinkle"],
  snow: ["snow", "sleet", "flurries", "hail", "blizzard", "ice", "freezing",],
  wind: ["breezy", "windy", "gusty", "gale"],
  fog: ["fog", "mist", "haze", "smoke", "dust", "humid"],
}

const weatherBackground = new Map([
  ["sun", new ImageData(
    {
      filePath: sunny_bg_namespaceObject,
      imgName: "Bright Sun and Silhouette of Mountains Under Blue Sky",
      imgUrl: "https://www.pexels.com/photo/bright-sun-and-silhouette-of-mountains-under-blue-sky-13719515/",
      authorName: "Erica On the Go",
      authorUrl: "https://www.pexels.com/@ericaonthego/"
    })],
  ["cloud", new ImageData(
    {
      filePath: cloudy_bg_namespaceObject,
      imgName: "Bird's Eye View of City Under Cloudy Sky",
      imgUrl: "https://www.pexels.com/photo/bird-s-eye-view-of-city-under-cloudy-sky-1689644/",
      authorName: "Tom Fisk",
      authorUrl: "https://www.pexels.com/@tomfisk/"
    })],
  ["rain", new ImageData(
    {
      filePath: rain_bg_namespaceObject,
      imgName: "View of Cars and Pedestrians on the Street in Rain",
      imgUrl: "https://www.pexels.com/photo/view-of-cars-and-pedestrians-on-the-street-in-rain-25961352/",
      authorName: "Nikita Korolkov",
      authorUrl: "https://www.pexels.com/@nikita-korolkov-96279179/"
    })],
  ["snow", new ImageData(
    {
      filePath: snow_bg_namespaceObject,
      imgName: "Tree on Snow Covered Ground Near Lake",
      imgUrl: "https://www.pexels.com/photo/tree-on-snow-covered-ground-near-lake-3736497/",
      authorName: "K",
      authorUrl: "https://www.pexels.com/@kelly/"
    })],
  ["wind", new ImageData(
    {
      filePath: windy_bg_namespaceObject,
      imgName: "Coconut Trees Near the Sea",
      imgUrl: "https://www.pexels.com/photo/coconut-trees-near-the-sea-12661315/",
      authorName: "Atlantic Ambience",
      authorUrl: "https://www.pexels.com/@freestockpro/"
    })],
  ["fog", new ImageData(
    {
      filePath: fog_bg_namespaceObject,
      imgName: "Serene Foggy Landscape in Mist",
      imgUrl: "https://www.pexels.com/photo/serene-foggy-forest-landscape-in-mist-31612164/",
      authorName: "eberhard grossgasteiger",
      authorUrl: "https://www.pexels.com/@eberhardgross/"
    })]
])

const weatherIcon = new Map([
  ["sun", sun_light_namespaceObject],
  ["cloud", cloud_namespaceObject],
  ["rain", rain_namespaceObject],
  ["snow", snow_flake_namespaceObject],
  ["wind", wind_namespaceObject],
  ["fog", fog_namespaceObject]
])

function getWeatherBackground(condition) {
  if (typeof condition !== "string") {
    throw new Error("weatherBackground error: Argument is not a string.");
  }

  return weatherBackground.get(getWeatherType(condition));
}

function getWeatherIcon(condition) {
  if (typeof condition !== "string") {
    throw new Error("weatherIcon error: Argument is not a string.");
  }

  return weatherIcon.get(getWeatherType(condition));
}

function getWeatherType(conditionString) {
  let conditionKeywords = conditionString.toLowerCase().split(/\W/gm);

  for (let keyword of conditionKeywords) {
    for (let condition in weatherConditions) {
      if (weatherConditions[condition].includes(keyword)) {
        return condition;
      }
    }
  }

  throw new Error("weatherConditionType error: Could not find the weather condition type");
}


;// ./src/js/logic/weather-api.js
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



;// ./src/images/icons/general-ico/search_24dp.svg
const search_24dp_namespaceObject = __webpack_require__.p + "9223099050ba2128ea9d.svg";
;// ./src/images/icons/general-ico/location_on_24dp.svg
const location_on_24dp_namespaceObject = __webpack_require__.p + "07c5324f95cebbfeb9b8.svg";
;// ./src/images/icons/general-ico/attribution_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg
const attribution_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24_namespaceObject = __webpack_require__.p + "7a3d199c2fcde5b6401d.svg";
;// ./src/js/interface/location-page.js









function LocationPageComponent() {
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
  img.setAttribute("src", logo_512x512_namespaceObject);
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

  img.setAttribute("src", search_24dp_namespaceObject);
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
  img.setAttribute("src", location_on_24dp_namespaceObject);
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

  img.setAttribute("src", attribution_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24_namespaceObject);
  img.setAttribute("alt", "location logo");
  img.setAttribute("width", "24");
  img.setAttribute("height", "24");

  img.classList.add("image-attr__icon");

  return img;
}
;// ./src/js/logic/form-handling.js
function processFormSubmission(form) {
  const formData = new FormData(form);
  const data = extractFormData(formData);
  return data;
}

function extractFormData(formData) {
  const data = {};
  for (let [key, value] of formData.entries()) {
    data[`${key}`] = value;
  }

  return data;
}



;// ./src/js/interface/loading-overlay.js
function createLoadingComponent() {
  const component = createLoadingDiv();
  const timerDisplay = component.querySelector(".timer");
  let container = null;

  const render = (containerSelector) => {
    container = containerSelector instanceof Node ? containerSelector : document.querySelector(`${containerSelector}`);

    if (!containerSelector) {
      throw new Error("LoaderComponent Error: Unable to retrieve container");
    }

    container.append(component);
    return;
  }

  const remove = () => {
    if (container.contains(component)) {
      container.removeChild(component);
    }
    return;
  }

  const createTimer = () => {
    let minute = 0;
    let second = 0;

    let minuteStr = `00`;
    let secondStr = `00`;
    let counting = false;


    const count = () => {
      if (counting) {
        second++;

        if (second > 59) {
          second = 0;
          minute++;
          secondStr = '0' + second;
        } else if (second < 10) {
          secondStr = '0' + second;
        } else {
          secondStr = second;
        }

        if (minute < 10) {
          minuteStr = '0' + minute;
        } else {
          minuteStr = minute;
        }

        timerDisplay.textContent = `Process time: ${minuteStr}:${secondStr}`;

        setTimeout(count, 1000);
      }
    };

    const reset = () => {
      minute = 0;
      second = 0;

      minuteStr = `00`;
      secondStr = `00`;
      counting = false;
      timerDisplay.textContent = `Process time: ${minuteStr}:${secondStr}`;
    }

    const start = () => {
      counting = true;
      count();
    };

    const stop = () => {
      counting = false;
    };

    return {
      start,
      stop,
      reset
    }
  }

  const startTimer = () => timer.start();
  const stopTimer = () => timer.stop();
  const resetTimer = () => timer.reset();

  const timer = createTimer();

  return {
    render,
    remove,
    startTimer,
    stopTimer,
    resetTimer,
  }
}

function createLoadingDiv() {
  const div = document.createElement("div");
  div.classList.add("loading-overlay");

  const loader = createLoader();
  const timer = createTimerContainer();

  div.append(loader, timer);
  return div;
}

function createLoader() {
  const loader = document.createElement("div");

  loader.classList.add("loader");
  loader.append(createCircle(), createCircle(), createCircle());

  return loader;
}

function createCircle() {
  const circle = document.createElement("div");
  const dot = document.createElement("div");
  const outline = document.createElement("div");

  circle.classList.add("circle");
  dot.classList.add("dot");
  outline.classList.add("outline");

  circle.append(dot, outline);

  return circle;
}

function createTimerContainer() {
  const p = document.createElement("p");

  p.classList.add("timer");
  p.textContent = `Process time: 00:00`;

  return p;
};



;// ./src/images/icons/general-ico/xmark.svg
const xmark_namespaceObject = __webpack_require__.p + "9fd435009db9a2fe3c29.svg";
;// ./src/images/icons/general-ico/xmark-circle-solid.svg
const xmark_circle_solid_namespaceObject = __webpack_require__.p + "f808bbfa6779fc81af23.svg";
;// ./src/js/interface/error-popup.js



function createErrorPopupComponent() {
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

  img.setAttribute("src", xmark_circle_solid_namespaceObject);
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

  img.setAttribute("src", xmark_namespaceObject);
  img.setAttribute("alt", "close icon");

  img.classList.add("close-icon");

  return img;
}
;// ./src/js/index.js










let tempMetric = sessionStorage.getItem('tempMetric');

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

/******/ })()
;
//# sourceMappingURL=main.js.map