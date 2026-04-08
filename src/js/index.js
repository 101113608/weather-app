import "../styles.css";
import { getWeather } from "./logic/weather-api";
(function () {
  getWeather("melbourne").then((result) => console.log(result));
})();
