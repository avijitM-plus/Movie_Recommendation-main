# 🎬 Movie Recommendation System

A content-based movie recommendation system built with Flask that suggests movies based on similarity, genres, ratings, and storylines.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

- **🔍 Search Recommendations**: Find similar movies based on a movie title
- **🎭 Filter Movies**: Filter by genre, minimum rating, and release year
- **📖 Story-Based Search**: Get recommendations by describing a movie plot
- **🖼️ Movie Thumbnails**: Displays movie posters via TMDB API

## 🛠️ Tech Stack

- **Backend**: Flask (Python)
- **ML/Data Processing**: Pandas, NumPy, Scikit-learn, NLTK
- **API**: TMDB (The Movie Database) for movie posters
- **Frontend**: HTML, CSS, JavaScript

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Movie_Recommendation.git
   cd Movie_Recommendation
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Download NLTK data** (if not already installed)
   ```python
   import nltk
   nltk.download('punkt')
   ```

4. **Run the application**
   ```bash
   python app.py
   ```

5. **Open your browser**
   Navigate to `http://127.0.0.1:5000`

## 📁 Project Structure

```
Movie_Recommendation/
├── app.py              # Main Flask application
├── config.py           # API keys (not tracked in git)
├── movies.py           # Movie processing utilities
├── movies.csv          # Movies dataset
├── credits.csv         # Movie credits dataset
├── requirements.txt    # Python dependencies
├── .gitignore          # Git ignore rules
├── templates/          # HTML templates
│   ├── index.html
│   ├── recommend.html
│   ├── recommendStory.html
│   └── filter.html
└── static/             # Static assets
    ├── css/
    └── js/
```

## 🎯 How It Works

### Content-Based Filtering
The system uses **cosine similarity** to find movies with similar content based on:
- Movie overview/description
- Genres
- Keywords
- Cast (top 3 actors)
- Director

### Text Processing
- Uses **Porter Stemmer** for text normalization
- **CountVectorizer** for feature extraction
- Creates a similarity matrix for all movies

## 📸 Screenshots

| Home Page | Recommendations |
|-----------|-----------------|
| Search, Filter, and Story tabs | Movie cards with posters |

## 🔑 API Key Setup

The app uses TMDB API for fetching movie posters. You need to create a `config.py` file with your API key:

1. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Create `config.py` in the project root:
   ```python
   TMDB_API_KEY = 'your_api_key_here'
   ```

> ⚠️ **Note**: The `config.py` file is listed in `.gitignore` to keep your API key private.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [TMDB](https://www.themoviedb.org/) for the movie poster API
- Movie dataset from Kaggle
