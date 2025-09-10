  export function formatLocation(location) {
    const lat = location.lat.toFixed(4);  // round to 4 decimal places
    const lng = location.lng.toFixed(4);  
    return `${lat}, ${lng}`;
  }