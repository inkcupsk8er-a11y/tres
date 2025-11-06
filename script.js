// Nuestra lista de datos personalizada
const data = [
    "Python", "JavaScript", "Java", "C#", "C++",
    "Ruby", "Go", "Swift", "Kotlin", "TypeScript",
    "PHP", "Rust"
];

const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const resultsContainer = document.getElementById('results-container');

const performSearch = () => {
    const query = searchInput.value.toLowerCase();
    
    // Limpiar resultados anteriores
    resultsContainer.innerHTML = '';

    // Filtrar los datos
    const filteredData = data.filter(item => 
        item.toLowerCase().includes(query)
    );

    // Mostrar los resultados
    if (filteredData.length > 0) {
        filteredData.forEach(item => {
            const resultElement = document.createElement('div');
            resultElement.className = 'result-item';
            resultElement.textContent = item;
            resultsContainer.appendChild(resultElement);
        });
    } else {
        resultsContainer.textContent = 'No se encontraron resultados.';
    }
};

searchButton.addEventListener('click', performSearch);