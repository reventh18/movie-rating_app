let movies = [];
let currentMovieId = null;
let currentRating = 0;

// Load movies when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadMovies();
});

// Load movies from JSON data
function loadMovies() {
    // In a real app, you'd fetch from an API
    // For this demo, we'll use the sample data directly
    const sampleData = {
        "movies": [
            {
                "id": 1,
                "title": "The Shawshank Redemption",
                "year": 1994,
                "genre": ["Drama"],
                "director": "Frank Darabont",
                "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
                "poster": "🎬",
                "averageRating": 4.8,
                "totalRatings": 150,
                "reviews": [
                    {"rating": 5, "review": "One of the greatest movies ever made!"},
                    {"rating": 4, "review": "Excellent storytelling and acting."}
                ]
            },
            {
                "id": 2,
                "title": "The Godfather",
                "year": 1972,
                "genre": ["Crime", "Drama"],
                "director": "Francis Ford Coppola",
                "description": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
                "poster": "🎬",
                "averageRating": 4.7,
                "totalRatings": 120,
                "reviews": [
                    {"rating": 5, "review": "Masterpiece! Marlon Brando was incredible."}
                ]
            },
            {
                "id": 3,
                "title": "The Dark Knight",
                "year": 2008,
                "genre": ["Action", "Crime", "Drama"],
                "director": "Christopher Nolan",
                "description": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
                "poster": "🎬",
                "averageRating": 4.9,
                "totalRatings": 200,
                "reviews": [
                    {"rating": 5, "review": "Heath Ledger's Joker is legendary!"}
                ]
            }
        ]
    };
    
    movies = sampleData.movies;
    displayMovies(movies);
}

// Display movies in the grid
function displayMovies(moviesToDisplay) {
    const container = document.getElementById('moviesContainer');
    container.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'movies-grid';

    moviesToDisplay.forEach(movie => {
        const movieCard = createMovieCard(movie);
        grid.appendChild(movieCard);
    });

    container.appendChild(grid);
}

// Create movie card HTML
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const stars = '⭐'.repeat(Math.round(movie.averageRating));
    
    card.innerHTML = `
        <div class="movie-poster">${movie.poster}</div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-year">${movie.year}</p>
            <p class="movie-genre">${movie.genre.join(', ')}</p>
            <p class="movie-director">Director: ${movie.director}</p>
            
            <div class="movie-rating">
                <span class="rating-stars">${stars}</span>
                <span>${movie.averageRating}/5</span>
            </div>
            <p class="total-ratings">${movie.totalRatings} ratings</p>
            
            <button class="rate-button" onclick="openRatingModal(${movie.id})">
                Rate This Movie
            </button>
            
            ${movie.reviews.length > 0 ? `
                <div class="review-section">
                    <strong>Recent Reviews:</strong>
                    ${movie.reviews.slice(0, 2).map(review => `
                        <div class="review">
                            <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
                            ${review.review}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;
    
    return card;
}

// Search/filter movies
function filterMovies() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filteredMovies = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.genre.some(genre => genre.toLowerCase().includes(searchTerm)) ||
        movie.director.toLowerCase().includes(searchTerm)
    );
    
    displayMovies(filteredMovies);
}

// Open rating modal
function openRatingModal(movieId) {
    currentMovieId = movieId;
    currentRating = 0;
    const movie = movies.find(m => m.id === movieId);
    
    document.getElementById('modalTitle').textContent = `Rate: ${movie.title}`;
    document.getElementById('ratingText').textContent = 'Select your rating';
    document.getElementById('reviewText').value = '';
    
    // Reset stars
    const stars = document.querySelectorAll('.modal .star');
    stars.forEach(star => star.style.opacity = '0.5');
    
    document.getElementById('ratingModal').style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('ratingModal').style.display = 'none';
}

// Set rating stars
function setRating(rating) {
    currentRating = rating;
    const stars = document.querySelectorAll('.modal .star');
    const ratingText = document.getElementById('ratingText');
    
    stars.forEach((star, index) => {
        star.style.opacity = index < rating ? '1' : '0.5';
    });
    
    ratingText.textContent = `You rated: ${rating} out of 5 stars`;
}

// Submit rating
function submitRating() {
    if (currentRating === 0) {
        alert('Please select a rating!');
        return;
    }
    
    const movie = movies.find(m => m.id === currentMovieId);
    const reviewText = document.getElementById('reviewText').value;
    
    // Add new review
    movie.reviews.unshift({
        rating: currentRating,
        review: reviewText
    });
    
    // Update average rating (simplified calculation)
    const totalRatings = movie.reviews.length;
    const sumRatings = movie.reviews.reduce((sum, review) => sum + review.rating, 0);
    movie.averageRating = (sumRatings / totalRatings).toFixed(1);
    movie.totalRatings = totalRatings;
    
    // Refresh display
    displayMovies(movies);
    closeModal();
    
    alert('Thank you for your rating!');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('ratingModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Add Enter key support for search
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        filterMovies();
    }
});