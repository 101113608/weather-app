import sunIcon from "../../images/icons/weather-ico/sun-light.svg";
import cloudIcon from "../../images/icons/weather-ico/cloud.svg";
import rainIcon from "../../images/icons/weather-ico/rain.svg";
import snowIcon from "../../images/icons/weather-ico/snow-flake.svg";
import windIcon from "../../images/icons/weather-ico/wind.svg";
import fogIcon from "../../images/icons/weather-ico/fog.svg";

import sunBg from "../../images/backgrounds/sunny-bg.jpg";
import cloudBg from "../../images/backgrounds/cloudy-bg.jpg";
import rainBg from "../../images/backgrounds/rain-bg.jpg";
import snowBg from "../../images/backgrounds/snow-bg.jpg";
import windBg from "../../images/backgrounds/windy-bg.jpg";
import fogBg from "../../images/backgrounds/fog-bg.jpg";
import { ImageData } from "./asset-data";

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
      filePath: sunBg,
      imgName: "Bright Sun and Silhouette of Mountains Under Blue Sky",
      imgUrl: "https://www.pexels.com/photo/bright-sun-and-silhouette-of-mountains-under-blue-sky-13719515/",
      authorName: "Erica On the Go",
      authorUrl: "https://www.pexels.com/@ericaonthego/"
    })],
  ["cloud", new ImageData(
    {
      filePath: cloudBg,
      imgName: "Bird's Eye View of City Under Cloudy Sky",
      imgUrl: "https://www.pexels.com/photo/bird-s-eye-view-of-city-under-cloudy-sky-1689644/",
      authorName: "Tom Fisk",
      authorUrl: "https://www.pexels.com/@tomfisk/"
    })],
  ["rain", new ImageData(
    {
      filePath: rainBg,
      imgName: "View of Cars and Pedestrians on the Street in Rain",
      imgUrl: "https://www.pexels.com/photo/view-of-cars-and-pedestrians-on-the-street-in-rain-25961352/",
      authorName: "Nikita Korolkov",
      authorUrl: "https://www.pexels.com/@nikita-korolkov-96279179/"
    })],
  ["snow", new ImageData(
    {
      filePath: snowBg,
      imgName: "Tree on Snow Covered Ground Near Lake",
      imgUrl: "https://www.pexels.com/photo/tree-on-snow-covered-ground-near-lake-3736497/",
      authorName: "K",
      authorUrl: "https://www.pexels.com/@kelly/"
    })],
  ["wind", new ImageData(
    {
      filePath: windBg,
      imgName: "Coconut Trees Near the Sea",
      imgUrl: "https://www.pexels.com/photo/coconut-trees-near-the-sea-12661315/",
      authorName: "Atlantic Ambience",
      authorUrl: "https://www.pexels.com/@freestockpro/"
    })],
  ["fog", new ImageData(
    {
      filePath: fogBg,
      imgName: "Serene Foggy Landscape in Mist",
      imgUrl: "https://www.pexels.com/photo/serene-foggy-forest-landscape-in-mist-31612164/",
      authorName: "eberhard grossgasteiger",
      authorUrl: "https://www.pexels.com/@eberhardgross/"
    })]
])

const weatherIcon = new Map([
  ["sun", sunIcon],
  ["cloud", cloudIcon],
  ["rain", rainIcon],
  ["snow", snowIcon],
  ["wind", windIcon],
  ["fog", fogIcon]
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

export { getWeatherBackground, getWeatherIcon}