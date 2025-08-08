// TMDb API Configuration
const TMDB_API_KEY = 'YOUR_TMDB_API_KEY'; // Replace with your actual API key
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// App State
let currentMovies = [];
let currentPage = 1;
let totalPages = 1;
let currentSearchQuery = '';
let currentSortBy = 'popularity';
let currentGenreFilter = '';
let currentViewMode = 'grid';
let genres = [];

// DOM Elements
const elements = {
    searchInput: document.getElementById('movie-search-input'),
    searchButton: document.getElementById('search-button'),
    moviesGrid: document.getElementById('movies-grid'),
    loadingSection: document.getElementById('loading-section'),
    sortSelect: document.getElementById('sort-select'),
    genreFilter: document.getElementById('genre-filter'),
    gridViewButton: document.getElementById('grid-view'),
    listViewButton: document.getElementById('list-view'),
    prevPageButton: document.getElementById('prev-page'),
    nextPageButton: document.getElementById('next-page'),
    pageInfo: document.getElementById('page-info')
};

// Initialize the app
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await initializeApp();
    } catch (error) {
        console.error('Failed to initialize app:', error);
        showError('Failed to load the application. Please refresh the page.');
    }
});

async function initializeApp() {
    // Load genres first
    await loadGenres();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load initial movies
    await loadMovies();
}

async function loadGenres() {
    try {
        const response = await fetch(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}&language=en-US`);
        const data = await response.json();
        
        if (data.success === false) {
            throw new Error(data.status_message || 'Failed to load genres');
        }
        
        genres = data.genres;
        populateGenreFilter();
    } catch (error) {
        console.error('Error loading genres:', error);
        // Continue without genres if they fail to load
    }
}

function populateGenreFilter() {
    const genreFilter = elements.genreFilter;
    
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre.id;
        option.textContent = genre.name;
        genreFilter.appendChild(option);
    });
}

function setupEventListeners() {
    // Search functionality
    elements.searchInput.addEventListener('input', debounce(handleSearch, 500));
    elements.searchButton.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Sorting and filtering
    elements.sortSelect.addEventListener('change', handleSortChange);
    elements.genreFilter.addEventListener('change', handleGenreFilterChange);

    // View mode toggle
    elements.gridViewButton.addEventListener('click', () => setViewMode('grid'));
    elements.listViewButton.addEventListener('click', () => setViewMode('list'));

    // Pagination
    elements.prevPageButton.addEventListener('click', () => changePage(currentPage - 1));
    elements.nextPageButton.addEventListener('click', () => changePage(currentPage + 1));

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function handleSearch() {
    const query = elements.searchInput.value.trim();
    if (query !== currentSearchQuery) {
        currentSearchQuery = query;
        currentPage = 1;
        loadMovies();
    }
}

function handleSortChange() {
    currentSortBy = elements.sortSelect.value;
    loadMovies();
}

function handleGenreFilterChange() {
    currentGenreFilter = elements.genreFilter.value;
    currentPage = 1;
    loadMovies();
}

function setViewMode(mode) {
    currentViewMode = mode;
    
    // Update button states
    elements.gridViewButton.classList.toggle('active', mode === 'grid');
    elements.listViewButton.classList.toggle('active', mode === 'list');
    
    // Update grid class
    elements.moviesGrid.className = `movies-grid ${mode}-view`;
    
    // Re-render movies with new layout
    renderMovies(currentMovies);
}

async function changePage(page) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        await loadMovies();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function handleKeyboardNavigation(e) {
    // Escape key to clear search
    if (e.key === 'Escape' && document.activeElement === elements.searchInput) {
        elements.searchInput.value = '';
        handleSearch();
        elements.searchInput.blur();
    }
}

async function loadMovies() {
    showLoading(true);
    
    try {
        let url;
        
        if (currentSearchQuery) {
            // Search movies
            url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(currentSearchQuery)}&page=${currentPage}&include_adult=false`;
        } else {
            // Get popular movies
            url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=${currentPage}`;
        }
        
        // Add genre filter if selected
        if (currentGenreFilter) {
            url += `&with_genres=${currentGenreFilter}`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success === false) {
            throw new Error(data.status_message || 'Failed to load movies');
        }
        
        currentMovies = data.results;
        totalPages = Math.min(data.total_pages, 500); // TMDb limits to 500 pages
        
        // Sort movies if needed
        if (currentSortBy !== 'popularity') {
            sortMovies(currentSortBy);
        }
        
        renderMovies(currentMovies);
        updatePagination();
        
    } catch (error) {
        console.error('Error loading movies:', error);
        showError('Failed to load movies. Please try again.');
    } finally {
        showLoading(false);
    }
}

function sortMovies(sortBy) {
    currentMovies.sort((a, b) => {
        switch (sortBy) {
            case 'rating':
                return b.vote_average - a.vote_average;
            case 'title':
                return a.title.localeCompare(b.title);
            case 'release_date':
                return new Date(b.release_date) - new Date(a.release_date);
            default:
                return b.popularity - a.popularity;
        }
    });
}

function renderMovies(movies) {
    if (movies.length === 0) {
        elements.moviesGrid.innerHTML = `
            <div class="no-results">
                <h3>No movies found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    const moviesHTML = movies.map((movie, index) => createMovieCard(movie, index)).join('');
    elements.moviesGrid.innerHTML = moviesHTML;
    
    // Add event listeners to movie cards
    addMovieCardEventListeners();
}

function createMovieCard(movie, index) {
    const posterPath = movie.poster_path 
        ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/300x450/333/fff?text=No+Poster';
    
    const rating = movie.vote_average.toFixed(1);
    const stars = getStarRating(movie.vote_average);
    const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    const genreNames = movie.genre_ids 
        ? movie.genre_ids.map(id => genres.find(g => g.id === id)?.name).filter(Boolean).slice(0, 2).join(', ')
        : '';
    
    return `
        <div class="movie-card" data-movie-id="${movie.id}" tabindex="0" role="button" aria-label="Movie: ${movie.title}">
            <div class="movie-poster">
                <img src="${posterPath}" 
                     alt="${movie.title} poster" 
                     loading="lazy"
                     onerror="this.src='https://via.placeholder.com/300x450/333/fff?text=No+Poster'">
                <div class="movie-overlay">
                    <button class="play-button" aria-label="Play ${movie.title}">▶</button>
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span class="movie-year">${releaseYear}</span>
                    ${genreNames ? `<span class="movie-genre">${genreNames}</span>` : ''}
                </div>
                <div class="movie-rating">
                    <span class="rating-stars" aria-label="Rating: ${rating} out of 10">${stars}</span>
                    <span class="rating-number">${rating}</span>
                </div>
                <p class="movie-overview">${truncateText(movie.overview, 100)}</p>
            </div>
        </div>
    `;
}

function getStarRating(rating) {
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = rating % 2 >= 1;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '★'.repeat(fullStars) + (hasHalfStar ? '☆' : '') + '☆'.repeat(emptyStars);
}

function truncateText(text, maxLength) {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

function addMovieCardEventListeners() {
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach(card => {
        card.addEventListener('click', () => {
            const movieId = card.dataset.movieId;
            showMovieDetails(movieId);
        });
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const movieId = card.dataset.movieId;
                showMovieDetails(movieId);
            }
        });
    });
}

function showMovieDetails(movieId) {
    // This would typically open a modal or navigate to a details page
    // For now, we'll just log the movie ID
    console.log('Show details for movie:', movieId);
    
    // You could implement a modal here:
    // openMovieModal(movieId);
}

function updatePagination() {
    elements.pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    elements.prevPageButton.disabled = currentPage <= 1;
    elements.nextPageButton.disabled = currentPage >= totalPages;
    
    // Update ARIA labels for accessibility
    elements.prevPageButton.setAttribute('aria-label', 
        currentPage <= 1 ? 'Previous page (disabled)' : `Go to page ${currentPage - 1}`);
    elements.nextPageButton.setAttribute('aria-label', 
        currentPage >= totalPages ? 'Next page (disabled)' : `Go to page ${currentPage + 1}`);
}

function showLoading(show) {
    elements.loadingSection.style.display = show ? 'flex' : 'none';
    elements.moviesGrid.style.opacity = show ? '0.5' : '1';
}

function showError(message) {
    elements.moviesGrid.innerHTML = `
        <div class="error-message">
            <h3>Error</h3>
            <p>${message}</p>
            <button onclick="loadMovies()" class="retry-button">Try Again</button>
        </div>
    `;
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling for API key
if (TMDB_API_KEY === 'YOUR_TMDB_API_KEY') {
    showError(`
        <strong>API Key Required</strong><br>
        Please replace 'YOUR_TMDB_API_KEY' in main.js with your actual TMDb API key.<br>
        Get your free API key at: <a href="https://www.themoviedb.org/settings/api" target="_blank">https://www.themoviedb.org/settings/api</a>
    `);
}

