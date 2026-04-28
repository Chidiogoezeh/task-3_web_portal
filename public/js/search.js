import { apiClient } from './api.js';

const queryInput = document.getElementById('nl-query');
const searchBtn = document.getElementById('search-btn');
const resultsBody = document.getElementById('results-body');
const errorBanner = document.getElementById('error-banner');

const performSearch = async () => {
    const q = queryInput.value.trim();
    if (!q) return;

    errorBanner.textContent = '';
    resultsBody.textContent = ''; // Clear body safely

    try {
        const res = await apiClient(`/profiles/search?q=${encodeURIComponent(q)}`);
        // The array is located at res.data
        const profiles = res.data; 
        profiles.forEach(p => {
            const row = document.createElement('tr');
            ['name', 'gender', 'age', 'age_group', 'country_id'].forEach(key => {
                const td = document.createElement('td');
                td.textContent = p[key] ?? 'N/A';
                row.appendChild(td);
            });
            resultsBody.appendChild(row);
        });
    } catch (err) {
        errorBanner.textContent = err.message;
    }
};

searchBtn.addEventListener('click', performSearch);
queryInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });