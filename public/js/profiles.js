import { apiClient } from './api.js';

const tableBody = document.getElementById('tableBody');
const genderFilter = document.getElementById('genderFilter');

const renderTable = (profiles) => {
    tableBody.textContent = ''; // Clear content safely
    profiles.forEach(p => {
        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.textContent = p.name;

        const genderCell = document.createElement('td');
        genderCell.textContent = p.gender || 'N/A';

        const ageCell = document.createElement('td');
        ageCell.textContent = p.age || 'N/A';

        const countryCell = document.createElement('td');
        countryCell.textContent = p.country_id || 'N/A';

        row.append(nameCell, genderCell, ageCell, countryCell);
        tableBody.appendChild(row);
    });
};

const loadProfiles = async (queryString = '') => {
    try {
        const url = queryString ? `/profiles?${queryString}` : '/profiles';
        const res = await apiClient(url);
        // Correctly access the data array within the response object
        renderTable(res.data);
        // Optional: Update pagination UI here using res.page, res.total_pages
    } catch (err) {
        console.error("Failed to load profiles:", err.message);
    }
};

genderFilter.addEventListener('change', (e) => {
    loadProfiles(`gender=${e.target.value}`);
});

loadProfiles();

const exportBtn = document.getElementById('exportCsv');
exportBtn.addEventListener('click', async () => {
    try {
        const currentGender = document.getElementById('genderFilter').value;
        const res = await fetch(`http://localhost:3000/api/profiles/export?format=csv&gender=${currentGender}`, {
            headers: { 'X-API-Version': '1' },
            credentials: 'include'
        });
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `profiles_${Date.now()}.csv`;
        a.click();
    } catch (err) { alert("Export failed"); }
});