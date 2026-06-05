# 🎨 Frontend Architecture Guide

## Overview

The frontend is built using vanilla JavaScript with a clean, component-based architecture. This guide explains the structure, design patterns, and how to extend the application.

## Component Architecture

The frontend uses service-oriented architecture where each service handles a specific responsibility:

### 1. **WeatherAPIService**
Handles all communication with the backend API.

```javascript
const apiService = new WeatherAPIService();
const weather = await apiService.fetchWeather('London');
```

**Methods:**
- `fetchWeather(city)` - Fetches weather data for a city

**Error Handling:**
- Validates city name input
- Handles network errors
- Parses API error messages

### 2. **DOMService**
Manages all DOM element references and view updates.

```javascript
const domService = new DOMService();
domService.displayWeather(weatherData);
domService.showError(errorMessage);
domService.showLoading();
```

**Key Responsibilities:**
- Store references to all interactive elements
- Validate DOM elements on initialization
- Show/hide UI states
- Update display with data
- Manage CSS classes for visibility

### 3. **ValidationService**
Performs client-side input validation.

```javascript
const validation = ValidationService.validateCity('London');
if (!validation.isValid) {
    console.log(validation.error);
}
```

**Validation Rules:**
- Required field check
- Length validation (max 100 chars)
- Character validation (letters, spaces, hyphens, apostrophes)

### 4. **EventHandlerService**
Orchestrates user interactions and data flow.

```javascript
const eventHandler = new EventHandlerService(domService, apiService);
eventHandler.handleFormSubmit(event);
eventHandler.fetchAndDisplayWeather(city);
```

**Key Methods:**
- `handleFormSubmit()` - Handles form submission
- `fetchAndDisplayWeather()` - Orchestrates data fetching and display

### 5. **StorageService**
Manages browser local storage for persistent data.

```javascript
const storage = new StorageService();
storage.saveLastCity('London');
const lastCity = storage.getLastCity();
```

**Features:**
- Saves last searched city
- Retrieves saved data
- Graceful error handling

### 6. **KeyboardShortcutService**
Manages keyboard shortcuts for enhanced UX.

```javascript
new KeyboardShortcutService(domService);
// Ctrl/Cmd + K: Focus search input
// Escape: Clear input
```

### 7. **WeatherApp (Main Controller)**
Initializes and coordinates all services.

```javascript
const app = new WeatherApp();
// Automatically initializes all services
// Sets up event listeners
// Restores last city from storage
```

## Data Flow Diagram

```
User Input
    ↓
Form Submit Event
    ↓
EventHandlerService
    ↓
ValidationService (Client-side validation)
    ↓
WeatherAPIService (Backend API call)
    ↓
DOMService (Update UI)
    ↓
Display Weather / Error Message
```

## CSS Architecture

### Design System Variables

The CSS uses CSS custom properties (variables) for consistent design:

```css
:root {
    /* Colors */
    --primary-color: #2563eb;
    --secondary-color: #06b6d4;
    
    /* Spacing */
    --spacing-md: 1rem;
    
    /* Transitions */
    --transition-base: 250ms ease-in-out;
}
```

### Component Classes

**Layout Components:**
- `.app-container` - Main app wrapper
- `.header` - Application header
- `.main-content` - Main content area
- `.footer` - Application footer

**Search Components:**
- `.search-section` - Search area wrapper
- `.search-form` - Form element
- `.city-input` - Input field
- `.search-btn` - Search button

**Weather Display:**
- `.weather-card` - Main weather display
- `.weather-header` - City and temperature
- `.weather-details-grid` - Detail cards grid
- `.weather-detail-card` - Individual detail card

**State Components:**
- `.loading-indicator` - Loading animation
- `.error-message` - Error display
- `.empty-state` - Empty state message
- `.hidden` - Hide elements

### Responsive Design

Mobile-first approach with breakpoints:

```css
/* Base: Mobile (< 480px) */
.weather-card { padding: 1.5rem; }

/* Tablet (481px - 768px) */
@media (max-width: 768px) {
    .weather-details-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop (> 768px) */
/* Full layout with all features */
```

## State Management

The application uses a simple state management pattern through the `WeatherApp` class:

```javascript
class WeatherApp {
    constructor() {
        this.apiService = new WeatherAPIService();
        this.domService = new DOMService();
        // ... other services
    }
    
    async searchWeather(city) {
        // Orchestrates the search flow
        await this.eventHandlerService.fetchAndDisplayWeather(city);
        this.storageService.saveLastCity(city);
    }
}
```

**Global App Instance:**
```javascript
window.app = new WeatherApp();

// Access from anywhere
window.app.searchWeather('Paris');
```

## Extending the Application

### Adding New Features

**Example: Temperature Unit Toggle (°C / °F)**

1. Add to `DOMService`:
```javascript
this.elements.temperatureUnit = document.getElementById('tempUnit');
```

2. Add toggle method:
```javascript
class DOMService {
    toggleTemperatureUnit() {
        const current = this.elements.temperatureUnit.textContent;
        return current === '°C' ? '°F' : '°C';
    }
}
```

3. Update display logic:
```javascript
displayWeather(weather) {
    const isFahrenheit = this.elements.temperatureUnit.textContent === '°F';
    const temp = isFahrenheit ? 
        (weather.temperature * 9/5) + 32 : 
        weather.temperature;
    this.elements.temperature.textContent = Math.round(temp);
}
```

### Adding New Weather Details

1. Update HTML to add new card:
```html
<div class="weather-detail-card">
    <div class="detail-icon">🌅</div>
    <div class="detail-content">
        <p class="detail-label">Sunrise</p>
        <p id="detailSunrise" class="detail-value">--:--</p>
    </div>
</div>
```

2. Update backend API response to include new field

3. Update `DOMService.displayWeather()`:
```javascript
this.elements.detailSunrise.textContent = weather.sunrise;
```

### Adding Search History

```javascript
class StorageService {
    saveSearchHistory(city) {
        const history = this.getSearchHistory();
        history.unshift(city);
        localStorage.setItem('weatherApp_history', JSON.stringify(history.slice(0, 10)));
    }
    
    getSearchHistory() {
        return JSON.parse(localStorage.getItem('weatherApp_history')) || [];
    }
}
```

## Performance Best Practices

### Lazy Loading
```javascript
// Only load data when needed
async handleFormSubmit(event) {
    event.preventDefault();
    await this.fetchAndDisplayWeather(city); // Load on-demand
}
```

### Event Delegation
```javascript
// Single listener for multiple elements (if added)
document.addEventListener('click', (e) => {
    if (e.target.matches('.weather-detail-card')) {
        // Handle click
    }
});
```

### Debouncing (for frequent events)
```javascript
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Usage for input validation
const debouncedValidate = debounce((city) => {
    const validation = ValidationService.validateCity(city);
}, 300);
```

## Accessibility Implementation

### ARIA Attributes
```html
<input aria-label="City name input" placeholder="Enter city name...">
<div aria-live="polite" role="status">Loading...</div>
<div role="alert">Error message</div>
```

### Focus Management
```javascript
class DOMService {
    focusInput() {
        this.elements.input.focus();
    }
}
```

### Keyboard Navigation
- Tab: Navigate between focusable elements
- Enter: Submit form
- Escape: Clear input
- Ctrl/Cmd + K: Focus search

## Error Scenarios

### 1. Network Error
- Caught by try-catch in `fetchWeather()`
- User sees: "Network error. Please check your connection."

### 2. Invalid City
- Backend returns 404
- User sees: "City not found. Please enter a valid city."

### 3. API Key Invalid
- Backend returns 401
- User sees: "Invalid API key. Check your API key."

### 4. Validation Error
- Caught by `ValidationService`
- User sees: Specific validation error

## Testing the Frontend

### Manual Testing Checklist
- [ ] Search with valid city name
- [ ] Try invalid characters (numbers, special chars)
- [ ] Try empty search
- [ ] Test keyboard shortcuts (Ctrl+K, Escape)
- [ ] Test on mobile (responsive)
- [ ] Test in dark mode
- [ ] Test with screen reader
- [ ] Test network error (turn off internet)

### Example Test Cases
```javascript
// Unit test example
const validation = ValidationService.validateCity('London');
console.assert(validation.isValid === true);

const validation2 = ValidationService.validateCity('London123');
console.assert(validation2.isValid === false);
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android 100+

## Performance Metrics

- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3s

## Debugging Tips

### Enable Developer Logs
```javascript
// In browser console
window.app // Access global app instance
window.app.domService.elements // View all DOM elements
window.app.storageService.getLastCity() // Check stored data
```

### Common Issues

**Issue: Weather not displaying**
- Check browser console for errors
- Verify API key in backend
- Check network tab in DevTools

**Issue: Styles not applying**
- Clear browser cache
- Check CSS file loaded correctly
- Verify CSS classes in HTML

**Issue: Keyboard shortcuts not working**
- Check if input is focused
- Try different modifier keys (Ctrl vs Cmd on Mac)

## Future Enhancements

- [ ] Weather forecast (5-day, hourly)
- [ ] Multiple cities tracking
- [ ] Location-based search (geolocation)
- [ ] Weather alerts
- [ ] Historical data
- [ ] Unit tests (Jest, Vitest)
- [ ] E2E tests (Cypress, Playwright)
- [ ] PWA support (service workers)

---

**Last Updated:** May 11, 2026
**Maintained by:** WeatherApp Team