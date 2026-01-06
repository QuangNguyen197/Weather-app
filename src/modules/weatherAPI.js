/* global process */
// Weather API module - handles all API calls to Visual Crossing

const API_KEY = process.env.API_KEY;
const BASE_URL =
  'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

export async function fetchWeatherData(location) {
  try {
    if (!API_KEY) {
      throw new Error('Missing API key. Please set API_KEY in your .env file.');
    }
    // Construct API URL with parameters
    const url = `${BASE_URL}/${encodeURIComponent(location)}?unitGroup=us&key=${API_KEY}&contentType=json&include=current,days`;

    console.log('Fetching weather data for:', location);

    // Initially had `mode: cors` as an argument in `options` but found out that fetch function uses it by default
    const response = await fetch(url);

    // Check if response is ok
    if (!response.ok) {
      if (response.status === 400) {
        throw new Error('Location not found. Please enter a valid city name.');
      } else if (response.status === 401) {
        throw new Error('Invalid API key. Please check your configuration.');
      } else if (response.status === 429) {
        throw new Error('Too many requests. Please try again later.');
      } else {
        throw new Error(`Failed to fetch weather data (${response.status})`);
      }
    }

    const data = await response.json();
    console.log('Raw API data:', data);

    return data;
  } catch (error) {
    // Handle network errors
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your internet connection.');
    }
    throw error;
  }
}

export function processWeatherData(rawData) {
  const current = rawData.currentConditions;
  const todayDate = rawData.days[0].datetime;

  // Extract location info
  const location = {
    name: rawData.resolvedAddress,
    timezone: rawData.timezone,
  };
  // Process current weather
  const currentWeather = {
    datetime: todayDate,
    temp: current.temp,
    feelsLike: current.feelslike,
    humidity: current.humidity,
    windSpeed: current.windspeed,
    pressure: current.pressure,
    uvIndex: current.uvindex,
    conditions: current.conditions,
    icon: current.icon,
    description: current.description,
  };

  // Process 7-day forecast (including today)
  const forecast = rawData.days.slice(0, 7).map(day => ({
    datetime: day.datetime,
    tempMax: day.tempmax,
    tempMin: day.tempmin,
    conditions: day.conditions,
    icon: day.icon,
    precipProb: day.precipprob,
    humidity: day.humidity,
  }));

  console.log('Processed weather data:', {
    location,
    currentWeather,
    forecast,
  });

  return {
    location,
    currentWeather,
    forecast,
  };
}

export async function getWeatherData(location) {
  const rawData = await fetchWeatherData(location);
  return processWeatherData(rawData);
}
