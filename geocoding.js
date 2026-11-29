import $ from "jquery";

// Open-Meteo geographical search API.
// Reference: https://open-meteo.com/en/docs/geocoding-api
const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";

// Search for geographical locations by name.
export function searchLocations(query) {
  return $.ajax({
    url: GEOCODING_API,

    method: "GET",

    dataType: "json",

    timeout: 15000,

    data: {
      name: query.trim(),
      count: 5,
      language: "en",
      format: "json",
    },
  });
}

// Photon reverse geocoding API using OpenStreetMap data.
// Reference: https://github.com/komoot/photon
const REVERSE_GEOCODING_API = "https://photon.komoot.io/reverse";

// Identify the geographical location of selected coordinates.
export function reverseGeocode(lat, lng) {
  return $.ajax({
    url: REVERSE_GEOCODING_API,
    method: "GET",
    dataType: "json",
    timeout: 5000,

    data: {
      lat: lat,
      lon: lng,
      limit: 1,
      radius: 25,
      lang: "en",
    },
  });
}
