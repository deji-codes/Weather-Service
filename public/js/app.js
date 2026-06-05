/**
 * ============================================
 * WEATHER APP - MODERN FRONTEND
 * Production-Quality JavaScript
 * ============================================
 */

// ============================================
// API SERVICE - Handles backend communication
// ============================================

class WeatherAPIService {
    constructor(baseUrl = '/api') {
        this.baseUrl = baseUrl;
    }

    /**
     * Fetch weather data from backend
     * @param {string} city - City name
     * @returns {Promise<Object>} Weather data
     * @throws {Error} API error messages
     */
    async fetchWeather(city) {
        if (!city || !city.trim()) {
            throw new Error('City name is required.');
        }

        const encodedCity = encodeURIComponent(city.trim());
        
        try {
            const response = await fetch(`${this.baseUrl}/weather/${encodedCity}`);
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to fetch weather data.');
            }

            const data = await response.json();
            
            if (!data.success) {
                throw new Error(data.error || 'Unknown error occurred.');
            }

            return data.data;
        } catch (error) {
            // Re-throw with cleaner error message
            if (error instanceof TypeError) {
                throw new Error('Network error. Please check your connection.');
            }
            throw error;
        }
    }
}

// ============================================
// DOM SERVICE - Manages DOM element references
// ============================================

class DOMService {
    constructor() {
        this.elements = {
            form: document.getElementById('weatherForm'),
            input: document.getElementById('cityInput'),
            searchBtn: document.querySelector('.search-btn'),
            weatherCard: document.getElementById('weatherCard'),
            emptyState: document.getElementById('emptyState'),
            loadingIndicator: document.getElementById('loadingIndicator'),
            errorMessage: document.getElementById('errorMessage'),
            cityName: document.getElementById('cityName'),
            weatherCondition: document.getElementById('weatherCondition'),
            temperature: document.getElementById('temperature'),
            detailTemp: document.getElementById('detailTemp'),
            detailHumidity: document.getElementById('detailHumidity'),
            detailWindSpeed: document.getElementById('detailWindSpeed'),
            detailCondition: document.getElementById('detailCondition'),
            lastUpdated: document.getElementById('lastUpdated'),
        };

        this.validateElements();
    }

    /**
     * Validate that all required elements exist
     */
    validateElements() {
        const missingElements = Object.entries(this.elements)
            .filter(([key, element]) => !element)
            .map(([key]) => key);

        if (missingElements.length > 0) {
            console.error('Missing DOM elements:', missingElements);
        }
    }

    /**
     * Show loading indicator
     */
    showLoading() {
        this.elements.loadingIndicator.classList.remove('hidden');
        this.elements.weatherCard.classList.add('hidden');
        this.elements.emptyState.classList.add('hidden');
        this.elements.errorMessage.classList.add('hidden');
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        this.elements.loadingIndicator.classList.add('hidden');
    }

    /**
     * Show error message
     * @param {string} message - Error message
     */
    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.classList.remove('hidden');
        this.elements.weatherCard.classList.add('hidden');
        this.elements.emptyState.classList.add('hidden');
        this.hideLoading();
    }

    /**
     * Clear error message
     */
    clearError() {
        this.elements.errorMessage.classList.add('hidden');
        this.elements.errorMessage.textContent = '';
    }

    /**
     * Display weather data
     * @param {Object} weather - Weather data object
     */
    displayWeather(weather) {
        this.clearError();

        // Update header
        this.elements.cityName.textContent = `📍 ${weather.city}`;
        this.elements.weatherCondition.textContent = weather.condition;
        this.elements.temperature.textContent = Math.round(weather.temperature);

        // Update detail cards
        this.elements.detailTemp.textContent = `${Math.round(weather.temperature)}°C`;
        this.elements.detailHumidity.textContent = `${weather.humidity}%`;
        this.elements.detailWindSpeed.textContent = `${weather.windSpeed} m/s`;
        this.elements.detailCondition.textContent = weather.condition;

        // Update last updated timestamp
        this.elements.lastUpdated.textContent = `Last updated: ${this.getCurrentTime()}`;

        // Show weather card, hide others
        this.elements.weatherCard.classList.remove('hidden');
        this.elements.emptyState.classList.add('hidden');
        this.hideLoading();
    }

    /**
     * Show empty state
     */
    showEmptyState() {
        this.elements.emptyState.classList.remove('hidden');
        this.elements.weatherCard.classList.add('hidden');
        this.clearError();
        this.hideLoading();
    }

    /**
     * Get current time formatted
     * @returns {string} Formatted time
     */
    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }

    /**
     * Get input value and clear it
     * @returns {string} Input value
     */
    getAndClearInput() {
        const value = this.elements.input.value;
        this.elements.input.value = '';
        return value;
    }

    /**
     * Focus input field
     */
    focusInput() {
        this.elements.input.focus();
    }
}

// ============================================
// VALIDATION SERVICE - Input validation
// ============================================

class ValidationService {
    /**
     * Validate city name
     * @param {string} city - City name to validate
     * @returns {Object} { isValid, error }
     */
    static validateCity(city) {
        if (!city) {
            return { isValid: false, error: 'Please enter a city name.' };
        }

        const trimmed = city.trim();

        if (trimmed.length === 0) {
            return { isValid: false, error: 'City name cannot be empty.' };
        }

        if (trimmed.length > 100) {
            return { isValid: false, error: 'City name is too long (max 100 characters).' };
        }

        // Allow letters, spaces, hyphens, and apostrophes
        const cityRegex = /^[a-zA-Z\s\-']+$/;
        if (!cityRegex.test(trimmed)) {
            return { isValid: false, error: 'City name contains invalid characters.' };
        }

        return { isValid: true, error: null };
    }
}

// ============================================
// EVENT HANDLER SERVICE
// ============================================

class EventHandlerService {
    constructor(domService, apiService) {
        this.domService = domService;
        this.apiService = apiService;
    }

    /**
     * Handle form submission
     * @param {Event} event - Form submit event
     */
    async handleFormSubmit(event) {
        event.preventDefault();

        const city = this.domService.getAndClearInput();

        // Validate input
        const validation = ValidationService.validateCity(city);
        if (!validation.isValid) {
            this.domService.showError(validation.error);
            this.domService.focusInput();
            return;
        }

        // Fetch weather
        await this.fetchAndDisplayWeather(city);
    }

    /**
     * Fetch weather data and display it
     * @param {string} city - City name
     */
    async fetchAndDisplayWeather(city) {
        this.domService.showLoading();

        try {
            const weather = await this.apiService.fetchWeather(city);
            this.domService.displayWeather(weather);
        } catch (error) {
            const errorMessage = error.message || 'An unexpected error occurred. Please try again.';
            this.domService.showError(errorMessage);
        }

        this.domService.focusInput();
    }
}

// ============================================
// KEYBOARD SHORTCUT SERVICE
// ============================================

class KeyboardShortcutService {
    constructor(domService) {
        this.domService = domService;
        this.attachListeners();
    }

    attachListeners() {
        // Focus input with Ctrl/Cmd + K
        document.addEventListener('keydown', (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
                event.preventDefault();
                this.domService.focusInput();
            }
        });

        // Clear input with Escape
        this.domService.elements.input.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                this.domService.elements.input.value = '';
                this.domService.showEmptyState();
            }
        });
    }
}

// ============================================
// LOCAL STORAGE SERVICE - Remember recent searches
// ============================================

class StorageService {
    constructor(storageKey = 'weatherApp_lastCity') {
        this.storageKey = storageKey;
    }

    /**
     * Save last searched city
     * @param {string} city - City name
     */
    saveLastCity(city) {
        try {
            localStorage.setItem(this.storageKey, city);
        } catch (error) {
            console.warn('Could not save to localStorage:', error);
        }
    }

    /**
     * Get last searched city
     * @returns {string|null} Last city or null
     */
    getLastCity() {
        try {
            return localStorage.getItem(this.storageKey);
        } catch (error) {
            console.warn('Could not read from localStorage:', error);
            return null;
        }
    }

    /**
     * Clear storage
     */
    clearStorage() {
        try {
            localStorage.removeItem(this.storageKey);
        } catch (error) {
            console.warn('Could not clear localStorage:', error);
        }
    }
}

// ============================================
// APP - Main Application Controller
// ============================================

class WeatherApp {
    constructor() {
        this.apiService = new WeatherAPIService();
        this.domService = new DOMService();
        this.eventHandlerService = new EventHandlerService(
            this.domService,
            this.apiService
        );
        this.storageService = new StorageService();
        new KeyboardShortcutService(this.domService);

        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.attachEventListeners();
        this.restoreLastCity();
        this.setupAccessibility();
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        this.domService.elements.form.addEventListener('submit', (event) =>
            this.eventHandlerService.handleFormSubmit(event)
        );
    }

    /**
     * Restore last searched city from storage
     */
    restoreLastCity() {
        const lastCity = this.storageService.getLastCity();

        if (lastCity && lastCity.trim()) {
            // Optionally auto-load the last city
            // Uncomment the line below to enable auto-load
            // this.eventHandlerService.fetchAndDisplayWeather(lastCity);
        }
    }

    /**
     * Setup accessibility features
     */
    setupAccessibility() {
        // Announce loading states
        this.domService.elements.loadingIndicator.setAttribute('role', 'status');
        this.domService.elements.errorMessage.setAttribute('role', 'alert');
    }

    /**
     * Handle form submission from outside
     * @param {string} city - City name
     */
    async searchWeather(city) {
        await this.eventHandlerService.fetchAndDisplayWeather(city);
        this.storageService.saveLastCity(city);
    }
}

// ============================================
// APP INITIALIZATION
// ============================================

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.app = new WeatherApp();
    });
} else {
    window.app = new WeatherApp();
}

// Handle errors gracefully
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    if (window.app && window.app.domService) {
        window.app.domService.showError(
            'An unexpected error occurred. Please refresh and try again.'
        );
    }
});