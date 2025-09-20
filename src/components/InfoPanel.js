const imagePath = "../assets/images/";

export function renderInfoPanel(city, isPastEvent) {
  const infoContent = d3.select("#info-content");
  if (city.name === "Seoul") {
    infoContent.html(`
      <div class="info-block image-block">
        <img src="${city.image || `${imagePath}fallback.png`}" alt="${
      city.name
    }" class="city-image" onerror="this.src='${imagePath}fallback.png'">
      </div>
      <div class="info-block name-block">
        <div class="city-name">${city.name}</div>
      </div>
      <div class="info-block line-block">
        <div class="city-line"></div>
      </div>
      <div class="info-block title-block">
        <div class="event-title">Brewing the Base Layer | Espresso Happy Hour</div>
      </div>
      <div class="info-block date-block">
        <img src="${imagePath}Calendar_Seoul.png" alt="Calendar" class="calendar-icon" onerror="this.src='${imagePath}fallback.png'">
        <div class="event-date">Saturday, September 20 3:30 PM - 5:30 PM GMT+9</div>
      </div>
      <div class="info-block description-block">
        <div class="event-description">${city.description || ""}</div>
      </div>
      <div class="info-block button-block">
        <a href="https://luma.com/e0u6mnoc" class="event-button" target="_blank">Request to Join</a>
        <a href="#" class="event-button">Add to Calendar</a>
      </div>
    `);
  } else if (city.name === "Buenos Aires") {
    infoContent.html(`
      <div class="info-block image-block">
        <img src="${city.image || `${imagePath}fallback.png`}" alt="${
      city.name
    }" class="city-image" onerror="this.src='${imagePath}fallback.png'">
      </div>
      <div class="info-block name-block">
        <div class="city-name">${city.name}</div>
      </div>
      <div class="info-block line-block">
        <div class="city-line"></div>
      </div>
      <div class="info-block title-block">
        <div class="event-title">Swing by Espresso Brews</div>
      </div>
      <div class="info-block date-block">
        <img src="${imagePath}calandar2.png" alt="Calendar" class="calendar-icon" onerror="this.src='${imagePath}fallback.png'">
        <div class="event-date">Sooooooooon</div>
      </div>
      <div class="info-block description-block">
        <div class="event-description">${city.description || ""}</div>
      </div>
      <div class="info-block button-block">
        <a href="https://luma.com/e0u6mnoc" class="event-button" target="_blank">Request to Join</a>
        <a href="#" class="event-button">Add to Calendar</a>
      </div>
    `);
  } else if (isPastEvent) {
    infoContent.html(`
      <div class="info-block image-block">
        <img src="${city.image || `${imagePath}fallback.png`}" alt="${
      city.name
    }" class="city-image" onerror="this.src='${imagePath}fallback.png'">
      </div>
      <div class="info-block name-block">
        <div class="city-name">${city.name}</div>
      </div>
      <div class="info-block line-block">
        <div class="city-line"></div>
      </div>
      <div class="info-block title-block">
        <div class="event-title">${city.title || "Espresso Event"}</div>
      </div>
      <div class="info-block date-block">
        <img src="${
          city.calendar || `${imagePath}calandar3.png`
        }" alt="Calendar" class="calendar-icon" onerror="this.src='${imagePath}fallback.png'">
        <div class="event-date">Past Event</div>
      </div>
      <div class="info-block description-block">
        <div class="event-description">${city.description || ""}</div>
      </div>
      <div class="info-block button-block" style="margin-top: 90px;">
        <a href="#" class="event-button" style="font-size: 22px; padding: 12px 25px;">View Recap</a>
      </div>
    `);
  } else {
    infoContent.html(`
      <div class="info-block image-block">
        <img src="${city.image || `${imagePath}fallback.png`}" alt="${
      city.name
    }" class="city-image" onerror="this.src='${imagePath}fallback.png'">
      </div>
      <div class="info-block name-block">
        <div class="city-name">${city.name}</div>
      </div>
      <div class="info-block line-block">
        <div class="city-line"></div>
      </div>
    `);
  }
}