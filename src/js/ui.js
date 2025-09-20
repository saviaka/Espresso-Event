import { renderInfoPanel } from "../components/InfoPanel.js";

export function initUI(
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
  updateCitiesCallback
) {
  let currentWidth = width;

  function updateMapLayout(isShrunk) {
    currentWidth = isShrunk ? 1280 : 1860;
    svg.attr("width", currentWidth);
    projection.translate([currentWidth / 2, height / 1.5]);
    cityGroup
      .selectAll(".city-pin, .echo-ring, .city-label")
      .attr("cx", (d) => projection(d.coordinates)[0])
      .attr("cy", (d) => projection(d.coordinates)[1]);
    cityGroup
      .selectAll(".city-label")
      .attr("x", (d) => projection(d.coordinates)[0])
      .attr("y", (d) => projection(d.coordinates)[1] + 14);
    updatePinSizes(d3.zoomTransform(svg.node()).k);
  }

  d3.select(".close-button").on("click", () => {
    mapContainer.classed("shrunk", false);
    infoContainer.classed("visible", false);
    updateMapLayout(false);
  });

  d3.select("#logo").on(
    "click",
    () => (window.location.href = "https://www.espressosys.com/")
  );

  d3.selectAll("#toggle-button .tab").on("click", function () {
    const tab = d3.select(this);
    const isUpcoming = tab.attr("data-tab") === "upcoming";
    d3.selectAll("#toggle-button .tab")
      .classed("active", false)
      .classed("inactive", true);
    tab.classed("active", true).classed("inactive", false);
    d3.select("#toggle-button").style(
      "background",
      isUpcoming ? "#451f17" : "#d0e8f4"
    );
    updateCitiesCallback(cityGroup, projection, cities, updatePinSizes, isUpcoming);
  });

  const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  };

  window.addEventListener(
    "resize",
    debounce(() => {
      updateMapLayout(mapContainer.classed("shrunk"));
    }, 100)
  );
}

export function updateCities(
  cityGroup,
  projection,
  cities,
  updatePinSizes,
  isPastEvent
) {
  cityGroup.selectAll(".city-pin, .echo-ring, .city-label").remove();

  const pins = cityGroup
    .selectAll(".city-pin")
    .data(cities)
    .enter()
    .append("circle")
    .attr("class", `city-pin ${isPastEvent ? "past" : ""}`)
    .attr("cx", (d) => projection(d.coordinates)[0])
    .attr("cy", (d) => projection(d.coordinates)[1])
    .attr("r", 9)
    .on("mouseover", function (event, d) {
      d3.select(".tooltip")
        .style("display", "block")
        .html(`${d.name} (${d.country})`)
        .style("left", event.pageX + 10 + "px")
        .style("top", event.pageY - 20 + "px");
    })
    .on("mouseout", () => d3.select(".tooltip").style("display", "none"))
    .on("click", function (event, d) {
      d3.select("#map-container").classed("shrunk", true);
      d3.select("#info-container").classed("visible", true);
      renderInfoPanel(d, isPastEvent);
    });

  const rings = cityGroup
    .selectAll(".echo-ring")
    .data(cities)
    .enter()
    .append("circle")
    .attr("class", `echo-ring ${isPastEvent ? "past" : ""}`)
    .attr("cx", (d) => projection(d.coordinates)[0])
    .attr("cy", (d) => projection(d.coordinates)[1])
    .attr("r", 3)
    .append("animate")
    .attr("attributeName", "r")
    .attr("from", 3)
    .attr("to", 10)
    .attr("dur", "1.5s")
    .attr("repeatCount", "indefinite")
    .attr("begin", "0s")
    .append("animate")
    .attr("attributeName", "opacity")
    .attr("from", 0.7)
    .attr("to", 0)
    .attr("dur", "1.5s")
    .attr("repeatCount", "indefinite")
    .attr("begin", "0s");

  cityGroup
    .selectAll(".city-label")
    .data(cities)
    .enter()
    .append("text")
    .attr("class", "city-label")
    .attr("x", (d) => projection(d.coordinates)[0])
    .attr("y", (d) => projection(d.coordinates)[1] + 14)
    .text((d) => d.name)
    .attr("font-size", "12px")
    .attr("fill", "#451f17");

  updatePinSizes(1);
}