# 🤖 DataInsight AI - EDA & EFA Analysis Tool

> **Democratizing Data Analysis - From 7 to 70, A to Z**

A modern, interactive web application that automatically generates comprehensive EDA (Exploratory Data Analysis) and EFA (Exploratory Factor Analysis) reports from any uploaded dataset. Built with accessibility and user-friendliness in mind, making advanced data analysis accessible to everyone.

## 🌟 Features

### 📊 Exploratory Data Analysis (EDA)
- **Data Overview**: Comprehensive summary statistics and data preview
- **Missing Data Analysis**: Identify and quantify missing values
- **Distribution Visualization**: Interactive histograms for all numeric variables
- **Correlation Analysis**: Heatmap visualization of variable relationships
- **Outlier Detection**: Automatic identification of outliers using IQR method
- **Summary Statistics**: Mean, median, standard deviation, quartiles, and more

### 🔍 Exploratory Factor Analysis (EFA)
- **Scree Plot**: Visualize eigenvalues to determine optimal number of factors
- **Eigenvalue Analysis**: Kaiser criterion and variance explained metrics
- **Factor Extraction**: Automatic identification of latent factors
- **Variance Explanation**: Understand how much variance each factor explains

### 🤖 AI-Powered Assistant
- **Interactive Guidance**: Ask questions about your data analysis
- **Contextual Help**: Get explanations tailored to your dataset
- **Real-time Support**: Instant answers about missing data, correlations, and factors

### 🎨 Modern Design
- **Beautiful UI**: Inspired by professional academic project guidelines
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Accessible**: Designed for users of all technical backgrounds
- **Interactive Visualizations**: Powered by Plotly.js for rich, interactive charts

## 🚀 Quick Start

### Option 1: Use GitHub Pages (Recommended)
1. Visit the live site: `https://[your-username].github.io/lassoapp/`
2. Upload your CSV file
3. Get instant analysis!

### Option 2: Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/[your-username]/lassoapp.git
   cd lassoapp
   ```

2. Open `index.html` in your web browser
   - Simply double-click the file, or
   - Use a local server: `python -m http.server 8000` then visit `http://localhost:8000`

3. Upload your CSV file and start analyzing!

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- CSV file with your data
- No installation needed - runs entirely in the browser!

## 📁 Project Structure

```
lassoapp/
├── index.html          # Main HTML file
├── app.js             # Application logic and analysis functions
├── README.md          # This file
└── .gitignore         # Git ignore rules
```

## 🎯 Use Cases

### For Analysts & Data Scientists
- Quick exploratory analysis before modeling
- Identify data quality issues early
- Understand variable relationships
- Factor analysis for dimensionality reduction

### For Business Professionals
- Understand your data without coding
- Get actionable insights from datasets
- Visualize patterns and relationships
- Make data-driven decisions faster

### For Students & Researchers
- Learn EDA and EFA concepts interactively
- Analyze survey data, research datasets
- Generate reports for projects
- Understand statistical concepts visually

## 🔧 Technical Details

### Technologies Used
- **HTML5/CSS3**: Modern, responsive design
- **JavaScript (ES6+)**: Client-side processing
- **Plotly.js**: Interactive visualizations
- **PapaParse**: CSV parsing
- **Math.js**: Statistical calculations

### Analysis Methods
- **EDA**: Summary statistics, distributions, correlations, outlier detection
- **EFA**: Eigenvalue decomposition, scree plot, Kaiser criterion
- **Visualizations**: Histograms, heatmaps, scatter plots

## 📊 Supported Data Formats

- **CSV files** with headers
- Numeric and categorical variables
- Handles missing values automatically
- Works with datasets of various sizes

## 🎓 Educational Focus

This project was developed for:
- **MSBA Students**: Transportation, Supply Chain, and Logistics focus
- **Predictive & Prescriptive Analytics**: Supporting coursework
- **Portfolio Development**: Showcase data analysis skills

## 🤝 Contributing

This is a project for academic purposes. Suggestions and improvements are welcome!

## 📝 License

MIT License - Feel free to use and modify for your projects.

## 🙏 Acknowledgments

- Built for Royal's MSBA project
- Inspired by the "Cursor of EDA/EFA" vision
- Designed to democratize data analysis for everyone

## 🔗 Links

- **Live Demo**: [GitHub Pages URL]
- **Repository**: [GitHub Repository URL]

## 💡 Tips for Best Results

1. **Clean Your Data**: While the tool handles missing values, cleaner data = better insights
2. **Numeric Variables**: EFA works best with numeric variables (at least 3)
3. **Sample Size**: Larger datasets (1000+ rows) provide more reliable factor analysis
4. **Ask the AI**: Use the AI assistant for help understanding your results!

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ for democratizing data analysis**

*"Making advanced analytics accessible to everyone, from 7 to 70, A to Z"*
