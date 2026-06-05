# 🌤️ WeatherApp - Modern Weather Application

A production-quality weather application featuring a modern, responsive frontend and a robust backend API. Get real-time weather updates for any city in the world.

## ✨ Features

### Frontend
- **🎨 Modern UI/UX**: Clean, intuitive interface with a sleek design system
- **📱 Fully Responsive**: Mobile-first design that works seamlessly on all devices
- **⚡ Real-time Updates**: Instant weather data fetching and display
- **♿ Accessible**: WCAG 2.1 compliant with keyboard shortcuts and screen reader support
- **🌓 Dark Mode Ready**: Automatic dark mode support based on system preferences
- **🚀 Performance Optimized**: Lightweight, fast-loading application
- **🛡️ Error Handling**: User-friendly error messages and validation

### Backend
- **RESTful API**: Clean API endpoints for weather data
- **🔐 Secure**: Environment variable configuration for API keys
- **⚠️ Error Management**: Comprehensive error handling and validation
- **🔄 Real-time Data**: Fetches live weather from OpenWeatherMap API

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **OpenWeatherMap API Key** (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. **Clone or download the project**
   ```bash
   cd Weather-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root:
   ```
   API_KEY=your_openweathermap_api_key_here
   PORT=5000
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
Weather-App/
├── app.js                 # Express server & API endpoints
├── weatherService.js      # Weather data fetching logic
├── package.json          # Project dependencies
├── .env                  # Environment variables (create this)
├── README.md             # This file
└── public/
    ├── index.html        # Main HTML structure
    ├── css/
    │   └── styles.css    # Complete styling system
    └── js/
        └── app.js        # Frontend application logic
```

## 🏗️ Architecture

### Frontend Architecture (Component-Based)
The JavaScript is organized into reusable service classes:

- **`WeatherAPIService`**: Handles all backend communication
- **`DOMService`**: Manages DOM element references and updates
- **`ValidationService`**: Input validation and error checking
- **`EventHandlerService`**: User interaction handling
- **`StorageService`**: Local storage management for recent searches
- **`KeyboardShortcutService`**: Keyboard shortcuts (Ctrl+K, Escape)
- **`WeatherApp`**: Main application controller

### Backend Architecture
- **Express.js**: Lightweight HTTP server
- **API Endpoints**:
  - `GET /api/weather/:city` - Fetch weather for a city
  - `GET /` - Serve the frontend

## 🎨 Design System

### Color Palette
- **Primary**: `#2563eb` (Blue)
- **Secondary**: `#06b6d4` (Cyan)
- **Success**: `#10b981` (Green)
- **Danger**: `#ef4444` (Red)
- **Neutral**: Grays from `#f9fafb` to `#1f2937`

### Typography
- **Font Family**: System fonts (optimized for readability)
- **Font Sizes**: Scale from `0.75rem` to `2.25rem`
- **Line Height**: 1.6 for body text

### Spacing & Sizing
- Consistent spacing scale: `0.25rem` to `3rem`
- Border radius: `0.375rem` to `1.5rem`
- Smooth transitions: `150ms` to `350ms`

### Responsive Breakpoints
- **Mobile** (< 480px): Single column layout
- **Tablet** (481px - 768px): Two-column grid
- **Desktop** (> 768px): Full multi-column layout

## 🔑 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + K` | Focus search input |
| `Escape` | Clear input & show empty state |
| `Enter` | Submit search (in input field) |

## 🛡️ Error Handling

The application handles multiple error scenarios:

1. **Empty Input**: "Please enter a city name."
2. **Invalid Characters**: "City name contains invalid characters."
3. **City Not Found**: "City not found. Please enter a valid city."
4. **Invalid API Key**: "Invalid API key. Check your API key."
5. **Network Error**: "Network error. Please check your internet connection."

## ♿ Accessibility Features

- **ARIA Labels**: All interactive elements have proper labels
- **Role Attributes**: Semantic roles for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Focus Management**: Clear focus indicators
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **High Contrast Mode**: Support for high contrast displays

## 🧪 Testing

### Manual Testing
1. Search for different cities
2. Test error handling with invalid inputs
3. Test keyboard shortcuts
4. Verify responsive design on different screen sizes
5. Test in dark mode

### Example Cities to Test
- London
- Tokyo
- New York
- Sydney
- Paris
- Berlin

## 🔧 API Documentation

### Weather Endpoint

**GET** `/api/weather/:city`

**Parameters:**
- `city` (string): City name (URL encoded)

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "city": "London",
    "temperature": 10,
    "condition": "Clouds",
    "humidity": 78,
    "windSpeed": 3.6
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "City not found. Please enter a valid city."
}
```

## 📊 Performance Optimization

- **CSS**: Optimized with CSS variables and efficient selectors
- **JavaScript**: Minified classes and organized code structure
- **Caching**: Local storage for recent searches
- **Lazy Loading**: Images and resources loaded on demand
- **Bundle Size**: Lightweight dependencies (Express.js only)

## 🔐 Security

- **Environment Variables**: API keys stored securely in `.env`
- **Input Validation**: Client and server-side validation
- **XSS Protection**: Proper DOM element handling
- **CORS Ready**: Can be configured for cross-origin requests

## 🚀 Deployment

### Heroku Deployment
```bash
heroku create your-app-name
heroku config:set API_KEY=your_api_key_here
git push heroku main
```

### Docker
Create a `Dockerfile`:
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 📦 Dependencies

- **axios**: ^1.14.0 - HTTP client for API requests
- **dotenv**: ^17.4.1 - Environment variable management
- **express**: ^4.18.2 - Web framework

## 🤝 Contributing

Improvements and suggestions are welcome! Consider:
- Adding forecast features
- Integrating additional weather APIs
- Enhancing mobile experience
- Adding user preferences
- Implementing unit tests

## 📄 License

ISC License - Feel free to use and modify

## 🙏 Credits

- Weather data: [OpenWeatherMap API](https://openweathermap.org/api)
- Icons: Unicode emojis
- Design system: Modern UI/UX best practices

## 📞 Support

For issues or questions:
1. Check the error message for guidance
2. Verify your API key is valid
3. Ensure internet connection
4. Clear browser cache and reload

---

**Made with ❤️ using modern web technologies**
