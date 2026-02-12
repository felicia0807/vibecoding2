// Filter Management
let currentFilters = {
    ageMin: 18,
    ageMax: 64,
    bmiMin: 15,
    bmiMax: 55,
    regions: ['northeast', 'northwest', 'southeast', 'southwest'],
    smoker: 'all',
    gender: 'all'
};

// Initialize filters
function initializeFilters() {
    // Age range sliders
    const ageMin = document.getElementById('age-min');
    const ageMax = document.getElementById('age-max');
    const ageMinVal = document.getElementById('age-min-val');
    const ageMaxVal = document.getElementById('age-max-val');
    
    ageMin.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        if (value < parseInt(ageMax.value)) {
            currentFilters.ageMin = value;
            ageMinVal.textContent = value;
            applyFilters();
        }
    });
    
    ageMax.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        if (value > parseInt(ageMin.value)) {
            currentFilters.ageMax = value;
            ageMaxVal.textContent = value;
            applyFilters();
        }
    });
    
    // BMI range sliders
    const bmiMin = document.getElementById('bmi-min');
    const bmiMax = document.getElementById('bmi-max');
    const bmiMinVal = document.getElementById('bmi-min-val');
    const bmiMaxVal = document.getElementById('bmi-max-val');
    
    bmiMin.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        if (value < parseInt(bmiMax.value)) {
            currentFilters.bmiMin = value;
            bmiMinVal.textContent = value;
            applyFilters();
        }
    });
    
    bmiMax.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        if (value > parseInt(bmiMin.value)) {
            currentFilters.bmiMax = value;
            bmiMaxVal.textContent = value;
            applyFilters();
        }
    });
    
    // Region checkboxes
    const regionCheckboxes = document.querySelectorAll('.region-filter');
    regionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                if (!currentFilters.regions.includes(e.target.value)) {
                    currentFilters.regions.push(e.target.value);
                }
            } else {
                currentFilters.regions = currentFilters.regions.filter(r => r !== e.target.value);
            }
            applyFilters();
        });
    });
    
    // Smoker radio buttons
    const smokerRadios = document.querySelectorAll('input[name="smoker"]');
    smokerRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentFilters.smoker = e.target.value;
            applyFilters();
        });
    });
    
    // Gender radio buttons
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    genderRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentFilters.gender = e.target.value;
            applyFilters();
        });
    });
    
    // Reset button
    const resetButton = document.getElementById('reset-filters');
    resetButton.addEventListener('click', resetFilters);
}

// Apply filters to data and update all charts
function applyFilters() {
    // Add fade out animation
    anime({
        targets: '.chart',
        opacity: 0.3,
        duration: 200,
        easing: 'easeInQuad',
        complete: function() {
            // Get filtered data
            const filteredData = window.dataLoader.getFilteredData(currentFilters);
            
            // Update all visualizations
            updateAllCharts(filteredData);
            
            // Update metrics
            window.dataLoader.updateMetrics(filteredData);
            
            // Fade in animation
            anime({
                targets: '.chart',
                opacity: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        }
    });
}

// Reset all filters
function resetFilters() {
    currentFilters = {
        ageMin: 18,
        ageMax: 64,
        bmiMin: 15,
        bmiMax: 55,
        regions: ['northeast', 'northwest', 'southeast', 'southwest'],
        smoker: 'all',
        gender: 'all'
    };
    
    // Reset UI elements
    document.getElementById('age-min').value = 18;
    document.getElementById('age-max').value = 64;
    document.getElementById('age-min-val').textContent = 18;
    document.getElementById('age-max-val').textContent = 64;
    
    document.getElementById('bmi-min').value = 15;
    document.getElementById('bmi-max').value = 55;
    document.getElementById('bmi-min-val').textContent = 15;
    document.getElementById('bmi-max-val').textContent = 55;
    
    document.querySelectorAll('.region-filter').forEach(cb => cb.checked = true);
    document.querySelector('input[name="smoker"][value="all"]').checked = true;
    document.querySelector('input[name="gender"][value="all"]').checked = true;
    
    // Animate reset button
    anime({
        targets: '#reset-filters',
        scale: [1, 1.1, 1],
        duration: 300,
        easing: 'easeOutBack'
    });
    
    applyFilters();
}

// Update all charts with new data
function updateAllCharts(data) {
    window.createHistogram(data, '#histogram-chart');
    window.createBoxPlot(data, '#boxplot-chart');
    window.createScatterPlot(data, '#age-scatter-chart', 'age');
    window.createScatterPlot(data, '#bmi-scatter-chart', 'bmi');
    window.createBarChart(data, '#regional-chart');
    window.createDonutChart(data, '#gender-chart');
}

// Export functions
window.filterManager = {
    initializeFilters,
    applyFilters,
    resetFilters,
    updateAllCharts
};
