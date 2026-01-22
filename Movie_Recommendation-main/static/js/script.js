function toggleForm(selectedForm) {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => form.classList.remove('active'));
    document.getElementById(selectedForm).classList.add('active');
}

let debounceTimer;
async function fetchSuggestions(query) {
    const suggestionsList = document.getElementById('suggestions');

    // Clear existing suggestions immediately
    suggestionsList.innerHTML = '';

    if (query.length < 2) return;

    // Debounce to avoid too many API calls
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
        try {
            const response = await fetch(`/search?query=${encodeURIComponent(query)}`);
            if (!response.ok) throw new Error('Failed to fetch suggestions');
            const suggestions = await response.json();

            // Clear again before adding new suggestions
            suggestionsList.innerHTML = '';

            suggestions.forEach(movie => {
                const option = document.createElement('option');
                option.value = movie;
                suggestionsList.appendChild(option);
            });
        } catch (error) {
            console.error('Error fetching suggestions:', error);
        }
    }, 200);
}