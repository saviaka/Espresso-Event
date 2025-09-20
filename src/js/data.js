export async function loadCities() {
  try {
    const response = await fetch("../data/cities.json");
    if (!response.ok) {
      throw new Error("Не вдалося завантажити cities.json");
    }
    const data = await response.json();
    return {
      upcomingCities: data.upcomingCities,
      pastCities: data.pastCities,
    };
  } catch (error) {
    console.error("Помилка завантаження даних міст:", error);
    return { upcomingCities: [], pastCities: [] };
  }
}