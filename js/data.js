// Hardcoded Air Quality Index data for 10 major Indian cities
// Selected for maximum AQI variation and geographic spacing to avoid overlap
// Data includes coordinates, AQI values at different times, and pollutant levels

const citiesData = [
  {
    name: "Delhi",
    coordinates: [28.6139, 77.209],
    aqiByHour: [
      245, 258, 267, 278, 289, 301, 315, 298, 276, 254, 243, 238, 245, 256, 268,
      287, 302, 318, 325, 312, 298, 276, 261, 249,
    ],
    pollutants: { pm25: 187, pm10: 245, no2: 45, so2: 12, co: 1.2, o3: 34 },
  },
  {
    name: "Kanpur",
    coordinates: [26.4499, 80.3319],
    aqiByHour: [
      215, 222, 228, 235, 242, 248, 255, 248, 235, 222, 215, 208, 215, 225, 238,
      252, 262, 268, 262, 248, 235, 225, 218, 212,
    ],
    pollutants: { pm25: 165, pm10: 215, no2: 48, so2: 20, co: 1.3, o3: 33 },
  },
  {
    name: "Patna",
    coordinates: [25.5941, 85.1376],
    aqiByHour: [
      188, 195, 202, 208, 215, 222, 228, 222, 208, 195, 188, 182, 188, 198, 212,
      225, 235, 242, 235, 222, 208, 198, 192, 185,
    ],
    pollutants: { pm25: 145, pm10: 188, no2: 44, so2: 18, co: 1.2, o3: 36 },
  },
  {
    name: "Kolkata",
    coordinates: [22.5726, 88.3639],
    aqiByHour: [
      165, 172, 178, 185, 192, 198, 205, 198, 185, 172, 165, 158, 165, 175, 188,
      198, 208, 215, 208, 195, 185, 175, 168, 162,
    ],
    pollutants: { pm25: 125, pm10: 165, no2: 42, so2: 18, co: 1.1, o3: 38 },
  },
  {
    name: "Ahmedabad",
    coordinates: [23.0225, 72.5714],
    aqiByHour: [
      145, 152, 158, 165, 172, 178, 185, 178, 165, 152, 145, 138, 145, 155, 168,
      178, 188, 195, 188, 178, 165, 155, 148, 142,
    ],
    pollutants: { pm25: 108, pm10: 145, no2: 40, so2: 16, co: 1.0, o3: 36 },
  },
  {
    name: "Mumbai",
    coordinates: [19.076, 72.8777],
    aqiByHour: [
      98, 102, 108, 115, 122, 128, 135, 142, 138, 125, 112, 105, 98, 95, 92, 98,
      105, 118, 128, 135, 125, 115, 108, 102,
    ],
    pollutants: { pm25: 68, pm10: 98, no2: 38, so2: 15, co: 0.9, o3: 42 },
  },
  {
    name: "Hyderabad",
    coordinates: [17.385, 78.4867],
    aqiByHour: [
      88, 92, 95, 98, 102, 108, 112, 115, 108, 98, 92, 88, 85, 88, 95, 102, 108,
      115, 118, 112, 105, 98, 92, 88,
    ],
    pollutants: { pm25: 62, pm10: 88, no2: 35, so2: 12, co: 0.8, o3: 40 },
  },
  {
    name: "Chennai",
    coordinates: [13.0827, 80.2707],
    aqiByHour: [
      78, 82, 85, 88, 92, 95, 98, 102, 98, 92, 85, 78, 75, 72, 75, 82, 88, 95,
      102, 98, 92, 85, 82, 78,
    ],
    pollutants: { pm25: 52, pm10: 78, no2: 32, so2: 10, co: 0.7, o3: 45 },
  },
  {
    name: "Bangalore",
    coordinates: [12.9716, 77.5946],
    aqiByHour: [
      68, 72, 75, 78, 82, 85, 88, 92, 88, 82, 75, 68, 65, 62, 68, 75, 82, 88,
      92, 88, 82, 75, 72, 68,
    ],
    pollutants: { pm25: 45, pm10: 68, no2: 28, so2: 8, co: 0.6, o3: 48 },
  },
  {
    name: "Srinagar",
    coordinates: [34.0837, 74.7973],
    aqiByHour: [
      52, 55, 58, 62, 65, 68, 72, 68, 62, 55, 52, 48, 52, 58, 65, 72, 78, 82,
      78, 72, 65, 58, 55, 52,
    ],
    pollutants: { pm25: 35, pm10: 52, no2: 25, so2: 7, co: 0.5, o3: 52 },
  },
];

// AQI Category definitions
const aqiCategories = [
  {
    min: 0,
    max: 50,
    label: "Good",
    color: 0x00e400,
    advice: "Air quality is satisfactory. Enjoy outdoor activities!",
  },
  {
    min: 51,
    max: 100,
    label: "Moderate",
    color: 0xffff00,
    advice:
      "Air quality is acceptable. Unusually sensitive people should consider limiting prolonged outdoor exertion.",
  },
  {
    min: 101,
    max: 150,
    label: "Unhealthy for Sensitive Groups",
    color: 0xff7e00,
    advice:
      "Members of sensitive groups may experience health effects. Reduce prolonged outdoor exertion.",
  },
  {
    min: 151,
    max: 200,
    label: "Unhealthy",
    color: 0xff0000,
    advice:
      "Everyone may begin to experience health effects. Avoid prolonged outdoor exertion.",
  },
  {
    min: 201,
    max: 300,
    label: "Very Unhealthy",
    color: 0x8f3f97,
    advice:
      "Health alert: everyone may experience serious health effects. Avoid outdoor activities.",
  },
  {
    min: 301,
    max: 500,
    label: "Hazardous",
    color: 0x7e0023,
    advice:
      "Health warning: emergency conditions. Everyone should avoid all outdoor exertion.",
  },
];

// Helper function to get AQI category
function getAQICategory(aqi) {
  for (let category of aqiCategories) {
    if (aqi >= category.min && aqi <= category.max) {
      return category;
    }
  }
  return aqiCategories[aqiCategories.length - 1]; // Return hazardous if beyond scale
}

// Helper function to get city data at specific hour
function getCityDataAtHour(cityName, hour) {
  const city = citiesData.find((c) => c.name === cityName);
  if (!city) return null;

  const aqi = city.aqiByHour[hour];
  const category = getAQICategory(aqi);

  return {
    name: city.name,
    coordinates: city.coordinates,
    aqi: aqi,
    category: category.label,
    color: category.color,
    advice: category.advice,
    pollutants: city.pollutants,
  };
}

// Get all cities data at specific hour
function getAllCitiesAtHour(hour) {
  return citiesData.map((city) => getCityDataAtHour(city.name, hour));
}
