export function initMap(svg, width, height, cities, updateCitiesCallback) {
  const projection = d3
    .geoMercator()
    .scale(170)
    .translate([width / 2, height / 1.5]);

  const path = d3.geoPath().projection(projection);
  const g = svg.append("g");
  const countryGroup = g.append("g").attr("class", "country-group");
  const cityGroup = g.append("g").attr("class", "city-group");

  function getPinRadius(k) {
    const minRadius = 1;
    const maxRadius = 9;
    const t = Math.log(k) / Math.log(8);
    return maxRadius - (maxRadius - minRadius) * t;
  }

  function updatePinSizes(k = 1) {
    const r = getPinRadius(k);
    cityGroup.selectAll(".city-pin").attr("r", r);
    cityGroup
      .selectAll(".echo-ring > animate[attributeName='r']")
      .attr("from", r)
      .attr("to", r + 7);
    cityGroup.selectAll(".echo-ring").attr("r", r);
    const fontSize = Math.max(4, 13 * (1 - (k - 1) / 7));
    cityGroup.selectAll(".city-label").attr("font-size", `${fontSize}px`);
    const offset = r * 1.5 + 5;
    cityGroup
      .selectAll(".city-label")
      .attr("y", (d) => projection(d.coordinates)[1] + offset);
  }

  d3.json("https://unpkg.com/world-atlas@2/countries-50m.json")
    .then((world) => {
      countryGroup
        .selectAll(".country")
        .data(topojson.feature(world, world.objects.countries).features)
        .enter()
        .append("path")
        .attr("class", "country")
        .attr("d", path)
        .on("mouseover", function (event, d) {
          d3.select(".tooltip")
            .style("display", "block")
            .html(d.properties.name)
            .style("left", event.pageX + 10 + "px")
            .style("top", event.pageY - 20 + "px");
        })
        .on("mouseout", () => d3.select(".tooltip").style("display", "none"));
      updateCitiesCallback(cityGroup, projection, cities, updatePinSizes);
    })
    .catch((error) => {
      console.error("Помилка завантаження даних країн:", error);
      g.append("text")
        .attr("x", width / 2)
        .attr("y", height / 2)
        .attr("text-anchor", "middle")
        .attr("fill", "#333")
        .text("Не вдалося завантажити карту країн. Показуємо лише міста.");
      updateCitiesCallback(cityGroup, projection, cities, updatePinSizes);
    });

  svg.call(
    d3
      .zoom()
      .extent([
        [0, 0],
        [width, height],
      ])
      .scaleExtent([1, 8])
      .translateExtent([
        [-width / 4, -height / 4],
        [width * 1.25, height * 1.25],
      ])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
        updatePinSizes(event.transform.k);
      })
  );

  return { projection, path, cityGroup, updatePinSizes };
}