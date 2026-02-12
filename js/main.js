// Main Application Entry Point
(async function() {
    console.log('🚀 Initializing Medical Dashboard...');
    
    try {
        // Load data
        console.log('📊 Loading data...');
        const data = await window.dataLoader.loadData();
        
        if (!data || data.length === 0) {
            console.error('❌ No data loaded');
            return;
        }
        
        console.log(`✅ Loaded ${data.length} records`);
        
        // Initialize page animations
        window.animations.initializePageAnimations();
        
        // Start floating animation for metric cards
        setTimeout(() => {
            window.animations.startFloatingAnimation();
        }, 1500);
        
        // Update metrics
        console.log('📈 Updating metrics...');
        window.dataLoader.updateMetrics(data);
        
        // Initialize filters
        console.log('🎛️ Initializing filters...');
        window.filterManager.initializeFilters();
        
        // Create all charts with delay for smooth animation
        console.log('📊 Creating visualizations...');
        
        setTimeout(() => {
            console.log('  - Creating histogram...');
            window.createHistogram(data, '#histogram-chart');
        }, 1500);
        
        setTimeout(() => {
            console.log('  - Creating box plot...');
            window.createBoxPlot(data, '#boxplot-chart');
        }, 1650);
        
        setTimeout(() => {
            console.log('  - Creating age scatter plot...');
            window.createScatterPlot(data, '#age-scatter-chart', 'age');
        }, 1800);
        
        setTimeout(() => {
            console.log('  - Creating BMI scatter plot...');
            window.createScatterPlot(data, '#bmi-scatter-chart', 'bmi');
        }, 1950);
        
        setTimeout(() => {
            console.log('  - Creating regional bar chart...');
            window.createBarChart(data, '#regional-chart');
        }, 2100);
        
        setTimeout(() => {
            console.log('  - Creating gender donut chart...');
            window.createDonutChart(data, '#gender-chart');
        }, 2250);
        
        // Dashboard ready
        setTimeout(() => {
            console.log('✅ Dashboard initialized successfully!');
            console.log('🎉 Ready for interaction');
        }, 3000);
        
    } catch (error) {
        console.error('❌ Error initializing dashboard:', error);
        // Show error message to user
        const container = document.querySelector('.container');
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            background: #ef4444;
            color: white;
            padding: 20px;
            border-radius: 12px;
            margin: 40px auto;
            max-width: 600px;
            text-align: center;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        `;
        errorDiv.innerHTML = `
            <h2>⚠️ Error Loading Dashboard</h2>
            <p>There was an error loading the medical data. Please check the console for details.</p>
            <p><strong>Error:</strong> ${error.message}</p>
        `;
        container.prepend(errorDiv);
        
        window.animations.shakeAnimation(errorDiv);
    }
})();

// Add window resize handler for responsive charts
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('🔄 Window resized, updating charts...');
        const data = window.dataLoader.getData();
        if (data && data.length > 0) {
            window.filterManager.updateAllCharts(data);
        }
    }, 300);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // R key to reset filters
    if (e.key === 'r' || e.key === 'R') {
        console.log('🔄 Resetting filters (keyboard shortcut)');
        window.filterManager.resetFilters();
    }
});

// Print welcome message
console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║     📊 MEDICAL INSURANCE CHARGES DASHBOARD                ║
║                                                           ║
║     Built with D3.js v7 & Anime.js                        ║
║     Analyzing 1,339 insurance records                     ║
║                                                           ║
║     Keyboard Shortcuts:                                   ║
║     - R: Reset all filters                                ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);
