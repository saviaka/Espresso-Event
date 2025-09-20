import { upcomingCities } from "./data.js";
import { initMap } from "./map.js";
import { initUI, updateCities } from "./ui.js";

const svg = d3.select("#map");
let width = 1860;
const height = 920;
svg.attr("width", width).attr("height", height);

const mapContainer = d3.select("#map-container");
const infoContainer = d3.select("#info-container");
let cities = upcomingCities;

const { projection, path, cityGroup, updatePinSizes } = initMap(
  svg,
  width,
  height,
  cities,
  (cityGroup, projection, cities, updatePinSizes) =>
    updateCities(cityGroup, projection, cities, updatePinSizes, cities !== upcomingCities)
);

initUI(
  svg,
  mapContainer,
  infoContainer,
  width,
  height,
  projection,
  path,
  cityGroup,
  cities,
  updatePinSizes,
  (cityGroup, projection, newCities, updatePinSizes, isPastEvent) => {
    cities = newCities;
    updateCities(cityGroup, projection, cities, updatePinSizes, isPastEvent);
  }
);