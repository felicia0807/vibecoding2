# 📊 Medical Insurance Charges Dashboard

An interactive data visualization dashboard analyzing medical insurance charges across 1,339 patient records.

## 🎯 Features

- **Interactive Visualizations** powered by D3.js v7
  - Charges Distribution Histogram
  - Age vs Charges Scatter Plot
  - BMI vs Charges Scatter Plot
  - Smoker vs Non-Smoker Box Plot
  - Regional Analysis Bar Chart
  - Gender Distribution Donut Chart

- **Smooth Animations** using Anime.js
  - Page load sequences
  - Metric counter animations
  - Chart element transitions
  - Hover interactions

- **Advanced Filtering**
  - Age range slider
  - BMI range slider
  - Region multi-select
  - Smoker/Gender filtering
  - Real-time chart updates

- **Responsive Design**
  - Mobile-friendly layouts
  - Adaptive chart sizing
  - Touch-friendly interactions

## 🚀 Quick Start

1. Open `index.html` in a modern web browser
2. Explore the visualizations
3. Use filters to drill down into the data
4. Hover over charts for detailed tooltips

## ⌨️ Keyboard Shortcuts

- **R**: Reset all filters

## 📁 Project Structure

```
medical-dashboard/
├── index.html              # Main HTML file
├── css/
│   ├── main.css           # Core styles & design system
│   └── charts.css         # Chart-specific styles
├── js/
│   ├── main.js            # Application entry point
│   ├── data-loader.js     # Data loading & filtering
│   ├── filters.js         # Filter management
│   ├── animations.js      # Anime.js animations
│   └── charts/
│       ├── histogram.js   # Distribution chart
│       ├── scatter.js     # Scatter plots
│       ├── boxplot.js     # Box plot comparison
│       ├── bar-chart.js   # Regional analysis
│       └── donut-chart.js # Gender distribution
└── data/
    └── medical-charges.csv # Dataset (1,339 records)
```

## 🎨 Color Scheme

- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Cyan (#06b6d4)
- **Smoker**: Red (#ef4444)
- **Non-Smoker**: Green (#10b981)
- **Male**: Blue (#3b82f6)
- **Female**: Pink (#ec4899)

## 📊 Data Insights

The dashboard reveals key patterns in medical insurance data:

- **Smoking Impact**: Smokers have 2-3x higher average charges
- **Age Correlation**: Charges increase with age, especially after 50
- **BMI Factor**: Higher BMI correlates with increased charges
- **Regional Variations**: Different regions show distinct charge patterns

## 🛠️ Technologies

- **D3.js v7** - Data visualization library
- **Anime.js v3.2** - Animation library
- **HTML5/CSS3** - Modern web standards
- **Vanilla JavaScript** - No framework dependencies

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Educational Value

This dashboard demonstrates:

- Advanced D3.js charting techniques
- Smooth animation patterns with Anime.js
- Responsive web design principles
- Data filtering and aggregation
- Clean code organization

## 📄 License

MIT License - Feel free to use for learning and projects

## 🤝 Credits

Created with ❤️ using D3.js and Anime.js
Data: Medical Insurance Charges Dataset

---

**Enjoy exploring the data! 🎉**
