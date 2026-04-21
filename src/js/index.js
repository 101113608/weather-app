import "../styles.css";
import { HomePageComponent } from "./interface/home-page";
import { getWeather } from "./logic/weather-api";

(function () {
  const homePageComponent = HomePageComponent("body");
  homePageComponent.render();

  getWeather("melbourne").then((result) => console.log(result));
})();
