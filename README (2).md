# VibeFlix - Movie App

A responsive and aesthetic movie application that connects to the TMDb API to display movies with search, sorting, filtering, and pagination capabilities.

## Features

### 🎬 Core Functionality
- **Real-time Movie Search**: Search for movies using the TMDb API
- **Movie Display**: Shows movie title, poster, rating, year, and genre
- **Star Rating System**: Visual star ratings based on TMDb ratings
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🔍 Advanced Features
- **Sorting Options**: Sort by popularity, rating, title, or release date
- **Genre Filtering**: Filter movies by specific genres
- **View Modes**: Toggle between grid and list view
- **Pagination**: Navigate through multiple pages of results
- **Loading States**: Beautiful loading animations during API calls

### ♿ Accessibility Features
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators for all interactive elements
- **Reduced Motion**: Respects user's motion preferences
- **High Contrast**: Good color contrast ratios for readability

### 🎨 Design Features
- **Modern UI**: Glassmorphism design with blur effects
- **Smooth Animations**: CSS transitions and hover effects
- **Gradient Backgrounds**: Beautiful gradient animations
- **Custom Scrollbar**: Styled scrollbar matching the theme

## Setup Instructions

### 1. Get TMDb API Key

1. Visit [TMDb](https://www.themoviedb.org/) and create a free account
2. Go to your [Account Settings](https://www.themoviedb.org/settings/api)
3. Request an API key for "Developer" use
4. Copy your API key

### 2. Configure the Application

1. Open `main.js` in your code editor
2. Find this line:
   ```javascript
   const TMDB_API_KEY = 'YOUR_TMDB_API_KEY';
   ```
3. Replace `'YOUR_TMDB_API_KEY'` with your actual API key:
   ```javascript
   const TMDB_API_KEY = 'your_actual_api_key_here';
   ```

### 3. Run the Application

1. Open `index.html` in your web browser
2. The app will automatically load popular movies
3. Start searching and exploring!

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── main.js            # JavaScript functionality and API integration
└── README.md          # This file
```

## API Endpoints Used

- **Popular Movies**: `/movie/popular`
- **Search Movies**: `/search/movie`
- **Genres**: `/genre/movie/list`
- **Movie Images**: `https://image.tmdb.org/t/p/w500`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Features in Detail

### Search Functionality
- Real-time search with 500ms debouncing
- Searches movie titles and descriptions
- Clear search with Escape key
- Search button and Enter key support

### Sorting System
- **Popularity**: TMDb's popularity score
- **Rating**: User vote average (0-10)
- **Title**: Alphabetical order
- **Release Date**: Newest first

### Filtering
- Filter by any TMDb genre
- Combines with search and sorting
- "All Genres" option to clear filter

### View Modes
- **Grid View**: Traditional card layout
- **List View**: Horizontal layout with more details
- Smooth transitions between modes

### Pagination
- Previous/Next navigation
- Page information display
- Automatic scroll to top on page change
- Disabled states for edge cases

## Error Handling

- Network error recovery
- API error messages
- Graceful fallbacks for missing data
- User-friendly error messages
- Retry functionality

## Performance Optimizations

- Lazy loading for images
- Debounced search input
- Efficient DOM updates
- Optimized CSS animations
- Minimal API calls

## Customization

### Colors
The app uses CSS custom properties for easy color customization. Main colors:
- Primary: `#4ecdc4` (Cyan)
- Secondary: `#ff6b6b` (Coral)
- Background: Dark gradient from `#0f0f23` to `#16213e`

### Layout
- Grid-based responsive layout
- Breakpoints at 576px, 768px, 992px, and 1200px
- Mobile-first design approach

## Troubleshooting

### Common Issues

1. **"API Key Required" Error**
   - Make sure you've replaced the placeholder API key in `main.js`
   - Verify your API key is correct
   - Check that your TMDb account is active

2. **No Movies Loading**
   - Check your internet connection
   - Verify the API key is working
   - Check browser console for errors

3. **Search Not Working**
   - Ensure you have a valid API key
   - Check that the search query is not empty
   - Verify network connectivity

### Debug Mode
Open browser developer tools (F12) to see:
- API request/response logs
- JavaScript errors
- Network activity

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- **TMDb API**: Movie data provided by [The Movie Database](https://www.themoviedb.org/)
- **Icons**: SVG icons for UI elements
- **Design**: Modern glassmorphism design with gradient effects

---

**Note**: This application requires an active internet connection to fetch movie data from the TMDb API.

