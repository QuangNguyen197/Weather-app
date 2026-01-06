// Helper functions for temperature conversion and formatting
import { format, parseISO } from 'date-fns';

export function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function roundTemp(temp, decimals = 0) {
  return Math.round(temp * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function formatDate(dateString, formatString = 'EEEE, MMMM d, yyyy') {
  try {
    const date = parseISO(dateString);
    return format(date, formatString);
  } catch (error) {
    console.error('Error handling date:', error);
    return dateString;
  }
}

export function getDayAbbreviation(dateString) {
  return formatDate(dateString, 'EEE');
}

export function mapWeatherIcon(icon) {
  const iconMap = {
    'clear-day': 'wi-day-sunny',
    'clear-night': 'wi-night-clear',
    'partly-cloudy-day': 'wi-day-cloudy',
    'partly-cloudy-night': 'wi-night-alt-cloudy',
    cloudy: 'wi-cloudy',
    fog: 'wi-fog',
    wind: 'wi-strong-wind',
    rain: 'wi-rain',
    snow: 'wi-snow',
    sleet: 'wi-sleet',
    'snow-showers-day': 'wi-day-snow',
    'snow-showers-night': 'wi-night-alt-snow',
    'thunder-rain': 'wi-thunderstorm',
    'thunder-showers-day': 'wi-day-thunderstorm',
    'thunder-showers-night': 'wi-night-alt-thunderstorm',
  };

  return iconMap[icon] || 'wi-day-sunny';
}

export function getWeatherTheme(icon, conditions) {
  const conditionsLower = conditions.toLowerCase();
  if (icon.includes('night')) {
    return 'night';
  }
  if (
    icon.includes('rain') ||
    icon.includes('thunder') ||
    conditionsLower.includes('rain') ||
    conditionsLower.includes('storm')
  ) {
    return 'rain';
  }

  if (icon.includes('cloudy') || conditionsLower.includes('cloud')) {
    return 'cloud';
  }

  return 'clear';
}

export function getUVDescription(uvIndex) {
  if (uvIndex <= 2) {
    return 'Low';
  }
  if (uvIndex <= 5) {
    return 'Moderate';
  }
  if (uvIndex <= 7) {
    return 'High';
  }
  if (uvIndex <= 10) {
    return 'Very High';
  }
  return 'Extreme';
}

export function capitalWords(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
