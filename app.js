// DataInsight AI - Main Application Logic
// EDA & EFA Analysis Tool

let currentData = null;
let currentDataFrame = null;
let analysisResults = {
    eda: null,
    efa: null,
    insights: null
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupFileUpload();
    setupNavigation();
    setupAI();
}

// ==================== File Upload ====================
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    
    // Click to upload
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].name.endsWith('.csv')) {
            processFile(files[0]);
        } else {
            showError('Please upload a CSV file.');
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    });
}

function processFile(file) {
    const uploadStatus = document.getElementById('uploadStatus');
    uploadStatus.innerHTML = '<div class="spinner"></div><p>Processing file...</p>';
    uploadStatus.classList.remove('hidden');
    
    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function(results) {
            if (results.errors.length > 0) {
                showError('Error parsing CSV: ' + results.errors[0].message);
                return;
            }
            
            currentData = results.data;
            currentDataFrame = convertToDataFrame(results.data);
            
            uploadStatus.innerHTML = '<div class="success-box"><strong>✓ File loaded successfully!</strong><p>' + 
                currentData.length + ' rows, ' + Object.keys(currentData[0]).length + ' columns</p></div>';
            
            addAIMessage('assistant', `Great! I've loaded your dataset with ${currentData.length} rows and ${Object.keys(currentData[0]).length} columns. Let me analyze it for you!`);
            
            // Start analysis
            setTimeout(() => {
                performEDA();
                performEFA();
                generateInsights();
            }, 500);
        },
        error: function(error) {
            showError('Error reading file: ' + error.message);
        }
    });
}

function convertToDataFrame(data) {
    if (data.length === 0) return null;
    
    const df = {
        columns: Object.keys(data[0]),
        rows: data,
        numericColumns: [],
        categoricalColumns: []
    };
    
    // Identify numeric vs categorical columns
    df.columns.forEach(col => {
        const sampleValues = data.slice(0, Math.min(100, data.length)).map(row => row[col]);
        const isNumeric = sampleValues.every(val => {
            if (val === null || val === '' || val === undefined) return true;
            return !isNaN(parseFloat(val)) && isFinite(val);
        });
        
        if (isNumeric) {
            df.numericColumns.push(col);
        } else {
            df.categoricalColumns.push(col);
        }
    });
    
    return df;
}

// ==================== EDA Analysis ====================
function performEDA() {
    if (!currentDataFrame) return;
    
    const edaContent = document.getElementById('edaContent');
    edaContent.innerHTML = '<div class="spinner"></div><p>Performing EDA analysis...</p>';
    
    setTimeout(() => {
        const edaResults = {
            summary: generateSummaryStats(),
            distributions: generateDistributions(),
            correlations: generateCorrelations(),
            missingData: analyzeMissingData(),
            outliers: detectOutliers()
        };
        
        analysisResults.eda = edaResults;
        displayEDA(edaResults);
        
        document.getElementById('eda').classList.remove('hidden');
        document.getElementById('dataOverview').classList.remove('hidden');
    }, 1000);
}

function generateSummaryStats() {
    const stats = {};
    
    currentDataFrame.numericColumns.forEach(col => {
        const values = currentData.map(row => parseFloat(row[col])).filter(v => !isNaN(v));
        if (values.length === 0) return;
        
        values.sort((a, b) => a - b);
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const median = values.length % 2 === 0 
            ? (values[values.length/2 - 1] + values[values.length/2]) / 2
            : values[Math.floor(values.length/2)];
        const std = Math.sqrt(values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length);
        const min = values[0];
        const max = values[values.length - 1];
        const q1 = values[Math.floor(values.length * 0.25)];
        const q3 = values[Math.floor(values.length * 0.75)];
        
        stats[col] = {
            mean: mean.toFixed(4),
            median: median.toFixed(4),
            std: std.toFixed(4),
            min: min.toFixed(4),
            max: max.toFixed(4),
            q1: q1.toFixed(4),
            q3: q3.toFixed(4),
            count: values.length
        };
    });
    
    return stats;
}

function generateDistributions() {
    const distributions = {};
    
    currentDataFrame.numericColumns.forEach(col => {
        const values = currentData.map(row => parseFloat(row[col])).filter(v => !isNaN(v));
        if (values.length === 0) return;
        
        // Create histogram data
        const min = Math.min(...values);
        const max = Math.max(...values);
        const bins = 20;
        const binWidth = (max - min) / bins;
        const histogram = new Array(bins).fill(0);
        
        values.forEach(val => {
            const binIndex = Math.min(Math.floor((val - min) / binWidth), bins - 1);
            histogram[binIndex]++;
        });
        
        distributions[col] = {
            values: values,
            histogram: histogram,
            binEdges: Array.from({length: bins + 1}, (_, i) => min + i * binWidth)
        };
    });
    
    return distributions;
}

function generateCorrelations() {
    const numericData = {};
    const correlations = {};
    
    // Extract numeric data
    currentDataFrame.numericColumns.forEach(col => {
        numericData[col] = currentData.map(row => parseFloat(row[col])).filter(v => !isNaN(v));
    });
    
    const cols = Object.keys(numericData);
    
    cols.forEach(col1 => {
        correlations[col1] = {};
        cols.forEach(col2 => {
            if (col1 === col2) {
                correlations[col1][col2] = 1.0;
            } else {
                correlations[col1][col2] = calculateCorrelation(numericData[col1], numericData[col2]);
            }
        });
    });
    
    return correlations;
}

function calculateCorrelation(x, y) {
    if (x.length !== y.length) return 0;
    
    const n = x.length;
    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;
    
    let numerator = 0;
    let sumXSq = 0;
    let sumYSq = 0;
    
    for (let i = 0; i < n; i++) {
        const dx = x[i] - meanX;
        const dy = y[i] - meanY;
        numerator += dx * dy;
        sumXSq += dx * dx;
        sumYSq += dy * dy;
    }
    
    const denominator = Math.sqrt(sumXSq * sumYSq);
    return denominator === 0 ? 0 : numerator / denominator;
}

function analyzeMissingData() {
    const missing = {};
    
    currentDataFrame.columns.forEach(col => {
        const missingCount = currentData.filter(row => 
            row[col] === null || row[col] === '' || row[col] === undefined
        ).length;
        
        missing[col] = {
            count: missingCount,
            percentage: ((missingCount / currentData.length) * 100).toFixed(2)
        };
    });
    
    return missing;
}

function detectOutliers() {
    const outliers = {};
    
    currentDataFrame.numericColumns.forEach(col => {
        const values = currentData.map(row => parseFloat(row[col])).filter(v => !isNaN(v));
        if (values.length === 0) return;
        
        values.sort((a, b) => a - b);
        const q1 = values[Math.floor(values.length * 0.25)];
        const q3 = values[Math.floor(values.length * 0.75)];
        const iqr = q3 - q1;
        const lowerBound = q1 - 1.5 * iqr;
        const upperBound = q3 + 1.5 * iqr;
        
        const outlierIndices = [];
        currentData.forEach((row, idx) => {
            const val = parseFloat(row[col]);
            if (!isNaN(val) && (val < lowerBound || val > upperBound)) {
                outlierIndices.push(idx);
            }
        });
        
        outliers[col] = {
            count: outlierIndices.length,
            percentage: ((outlierIndices.length / values.length) * 100).toFixed(2),
            lowerBound: lowerBound.toFixed(4),
            upperBound: upperBound.toFixed(4)
        };
    });
    
    return outliers;
}

function displayEDA(results) {
    const edaContent = document.getElementById('edaContent');
    let html = '';
    
    // Data Overview
    html += '<div class="card"><h3>📋 Data Overview</h3>';
    html += '<div class="stats-grid">';
    html += `<div class="stat-card"><div class="stat-value">${currentData.length}</div><div class="stat-label">Total Rows</div></div>`;
    html += `<div class="stat-card"><div class="stat-value">${currentDataFrame.columns.length}</div><div class="stat-label">Total Columns</div></div>`;
    html += `<div class="stat-card"><div class="stat-value">${currentDataFrame.numericColumns.length}</div><div class="stat-label">Numeric Columns</div></div>`;
    html += `<div class="stat-card"><div class="stat-value">${currentDataFrame.categoricalColumns.length}</div><div class="stat-label">Categorical Columns</div></div>`;
    html += '</div></div>';
    
    // Missing Data
    html += '<div class="card"><h3>⚠️ Missing Data Analysis</h3>';
    const missingCols = Object.keys(results.missingData).filter(col => results.missingData[col].count > 0);
    if (missingCols.length === 0) {
        html += '<div class="success-box">✓ No missing values found in your dataset!</div>';
    } else {
        html += '<div class="data-table"><table><thead><tr><th>Column</th><th>Missing Count</th><th>Percentage</th></tr></thead><tbody>';
        missingCols.forEach(col => {
            html += `<tr><td>${col}</td><td>${results.missingData[col].count}</td><td>${results.missingData[col].percentage}%</td></tr>`;
        });
        html += '</tbody></table></div>';
    }
    html += '</div>';
    
    // Summary Statistics
    html += '<div class="card"><h3>📊 Summary Statistics</h3>';
    html += '<div class="data-table"><table><thead><tr><th>Column</th><th>Mean</th><th>Median</th><th>Std Dev</th><th>Min</th><th>Max</th></tr></thead><tbody>';
    Object.keys(results.summary).forEach(col => {
        const stat = results.summary[col];
        html += `<tr><td>${col}</td><td>${stat.mean}</td><td>${stat.median}</td><td>${stat.std}</td><td>${stat.min}</td><td>${stat.max}</td></tr>`;
    });
    html += '</tbody></table></div></div>';
    
    // Distributions
    html += '<div class="card"><h3>📈 Variable Distributions</h3>';
    html += '<div id="distributionPlots"></div></div>';
    
    // Correlation Matrix
    if (currentDataFrame.numericColumns.length > 1) {
        html += '<div class="card"><h3>🔗 Correlation Matrix</h3>';
        html += '<div id="correlationPlot"></div></div>';
    }
    
    edaContent.innerHTML = html;
    
    // Display Data Overview
    displayDataOverview();
    
    // Create visualizations
    setTimeout(() => {
        createDistributionPlots(results.distributions);
        if (currentDataFrame.numericColumns.length > 1) {
            createCorrelationPlot(results.correlations);
        }
    }, 100);
}

function displayDataOverview() {
    const overviewContent = document.getElementById('dataOverviewContent');
    let html = '<div class="card"><h3>📋 Data Preview</h3>';
    html += '<div class="data-table"><table><thead><tr>';
    
    // Header
    currentDataFrame.columns.forEach(col => {
        html += `<th>${col}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    // First 10 rows
    currentData.slice(0, 10).forEach(row => {
        html += '<tr>';
        currentDataFrame.columns.forEach(col => {
            html += `<td>${row[col] || ''}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody></table></div></div>';
    
    overviewContent.innerHTML = html;
}

function createDistributionPlots(distributions) {
    const container = document.getElementById('distributionPlots');
    let html = '';
    
    Object.keys(distributions).forEach(col => {
        const dist = distributions[col];
        const plotId = `dist-${col.replace(/\s+/g, '-')}`;
        html += `<div class="viz-container"><div id="${plotId}"></div></div>`;
        
        setTimeout(() => {
            const trace = {
                x: dist.values,
                type: 'histogram',
                nbinsx: 20,
                marker: { color: '#0066CC' }
            };
            
            const layout = {
                title: `Distribution of ${col}`,
                xaxis: { title: col },
                yaxis: { title: 'Frequency' },
                height: 400
            };
            
            Plotly.newPlot(plotId, [trace], layout);
        }, 100);
    });
    
    container.innerHTML = html;
}

function createCorrelationPlot(correlations) {
    const cols = Object.keys(correlations);
    const matrix = cols.map(col1 => cols.map(col2 => correlations[col1][col2]));
    
    const trace = {
        z: matrix,
        x: cols,
        y: cols,
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0,
        text: matrix.map(row => row.map(val => val.toFixed(2))),
        texttemplate: '%{text}',
        textfont: { size: 10 }
    };
    
    const layout = {
        title: 'Correlation Matrix',
        height: 500,
        xaxis: { side: 'bottom' },
        yaxis: { autorange: 'reversed' }
    };
    
    Plotly.newPlot('correlationPlot', [trace], layout);
}

// ==================== EFA Analysis ====================
function performEFA() {
    if (!currentDataFrame || currentDataFrame.numericColumns.length < 3) {
        const efaContent = document.getElementById('efaContent');
        efaContent.innerHTML = '<div class="warning-box">EFA requires at least 3 numeric variables. Your dataset has ' + 
            currentDataFrame.numericColumns.length + ' numeric columns.</div>';
        document.getElementById('efa').classList.remove('hidden');
        return;
    }
    
    const efaContent = document.getElementById('efaContent');
    efaContent.innerHTML = '<div class="spinner"></div><p>Performing Factor Analysis...</p>';
    
    setTimeout(() => {
        const efaResults = {
            correlationMatrix: analysisResults.eda?.correlations || generateCorrelations(),
            eigenvalues: calculateEigenvalues(),
            factors: extractFactors(),
            loadings: null
        };
        
        analysisResults.efa = efaResults;
        displayEFA(efaResults);
        
        document.getElementById('efa').classList.remove('hidden');
    }, 1500);
}

function calculateEigenvalues() {
    // Simplified eigenvalue calculation using correlation matrix
    const corrMatrix = analysisResults.eda?.correlations || generateCorrelations();
    const cols = currentDataFrame.numericColumns;
    
    // Convert correlation object to matrix
    const matrix = cols.map(col1 => cols.map(col2 => corrMatrix[col1][col2]));
    
    // For simplicity, we'll use a basic approximation
    // In production, use a proper eigenvalue decomposition library
    const eigenvalues = [];
    const n = matrix.length;
    
    // Simplified calculation (for demonstration)
    for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let j = 0; j < n; j++) {
            sum += Math.abs(matrix[i][j]);
        }
        eigenvalues.push(sum / n);
    }
    
    eigenvalues.sort((a, b) => b - a);
    
    return eigenvalues.map((val, idx) => ({
        factor: idx + 1,
        eigenvalue: val.toFixed(4),
        variance: ((val / eigenvalues.reduce((a, b) => a + b, 0)) * 100).toFixed(2),
        cumulative: (eigenvalues.slice(0, idx + 1).reduce((a, b) => a + b, 0) / 
                     eigenvalues.reduce((a, b) => a + b, 0) * 100).toFixed(2)
    }));
}

function extractFactors() {
    // Simplified factor extraction
    const cols = currentDataFrame.numericColumns;
    const numFactors = Math.min(3, Math.floor(cols.length / 2));
    
    const factors = [];
    for (let i = 0; i < numFactors; i++) {
        factors.push({
            factor: i + 1,
            name: `Factor ${i + 1}`,
            description: `Latent factor ${i + 1} explaining variance in the data`
        });
    }
    
    return factors;
}

function displayEFA(results) {
    const efaContent = document.getElementById('efaContent');
    let html = '';
    
    // Scree Plot
    html += '<div class="card"><h3>📉 Scree Plot (Eigenvalues)</h3>';
    html += '<div id="screePlot"></div></div>';
    
    // Eigenvalues Table
    html += '<div class="card"><h3>📊 Eigenvalues & Variance Explained</h3>';
    html += '<div class="data-table"><table><thead><tr><th>Factor</th><th>Eigenvalue</th><th>Variance %</th><th>Cumulative %</th></tr></thead><tbody>';
    results.eigenvalues.forEach(eig => {
        html += `<tr><td>${eig.factor}</td><td>${eig.eigenvalue}</td><td>${eig.variance}%</td><td>${eig.cumulative}%</td></tr>`;
    });
    html += '</tbody></table></div></div>';
    
    // Factor Interpretation
    html += '<div class="card"><h3>🔍 Factor Interpretation</h3>';
    html += '<div class="info-box">';
    const significantFactors = results.eigenvalues.filter(e => parseFloat(e.eigenvalue) > 1.0);
    html += `<p><strong>Kaiser Criterion:</strong> ${significantFactors.length} factors have eigenvalues > 1.0</p>`;
    html += `<p><strong>Variance Explained:</strong> The first ${Math.min(3, significantFactors.length)} factors explain approximately `;
    if (significantFactors.length > 0) {
        html += `${significantFactors[Math.min(2, significantFactors.length - 1)].cumulative}% of the variance.`;
    }
    html += '</p></div></div>';
    
    efaContent.innerHTML = html;
    
    // Create scree plot
    setTimeout(() => {
        createScreePlot(results.eigenvalues);
    }, 100);
}

function createScreePlot(eigenvalues) {
    const trace = {
        x: eigenvalues.map(e => e.factor),
        y: eigenvalues.map(e => parseFloat(e.eigenvalue)),
        type: 'scatter',
        mode: 'lines+markers',
        name: 'Eigenvalues',
        line: { color: '#0066CC', width: 3 },
        marker: { size: 10, color: '#0066CC' }
    };
    
    // Kaiser criterion line (eigenvalue = 1)
    const kaiserLine = {
        x: [0.5, eigenvalues.length + 0.5],
        y: [1, 1],
        type: 'scatter',
        mode: 'lines',
        name: 'Kaiser Criterion (λ = 1)',
        line: { color: '#dc3545', dash: 'dash', width: 2 }
    };
    
    const layout = {
        title: 'Scree Plot - Factor Analysis',
        xaxis: { title: 'Factor Number' },
        yaxis: { title: 'Eigenvalue' },
        height: 400,
        shapes: [{
            type: 'line',
            x0: 0.5,
            x1: eigenvalues.length + 0.5,
            y0: 1,
            y1: 1,
            line: { color: '#dc3545', dash: 'dash', width: 2 }
        }]
    };
    
    Plotly.newPlot('screePlot', [trace, kaiserLine], layout);
}

// ==================== Insights Generation ====================
function generateInsights() {
    if (!analysisResults.eda || !analysisResults.efa) return;
    
    const insightsContent = document.getElementById('insightsContent');
    let html = '';
    
    html += '<div class="card"><h3>🎯 Key Findings</h3>';
    
    // Data Quality Insights
    html += '<div class="info-box"><h4>📊 Data Quality</h4><ul>';
    const missingCols = Object.keys(analysisResults.eda.missingData).filter(
        col => analysisResults.eda.missingData[col].count > 0
    );
    if (missingCols.length === 0) {
        html += '<li>✓ Excellent data quality - no missing values detected</li>';
    } else {
        html += `<li>⚠️ ${missingCols.length} column(s) contain missing values that may need attention</li>`;
    }
    html += '</ul></div>';
    
    // Correlation Insights
    if (currentDataFrame.numericColumns.length > 1) {
        html += '<div class="info-box"><h4>🔗 Relationships</h4><ul>';
        const correlations = analysisResults.eda.correlations;
        const strongCorrs = [];
        
        Object.keys(correlations).forEach(col1 => {
            Object.keys(correlations[col1]).forEach(col2 => {
                if (col1 !== col2 && Math.abs(correlations[col1][col2]) > 0.7) {
                    strongCorrs.push(`${col1} and ${col2} (r = ${correlations[col1][col2].toFixed(2)})`);
                }
            });
        });
        
        if (strongCorrs.length > 0) {
            html += `<li>Strong correlations found: ${strongCorrs.slice(0, 3).join(', ')}</li>`;
        } else {
            html += '<li>No extremely strong correlations detected between variables</li>';
        }
        html += '</ul></div>';
    }
    
    // Factor Analysis Insights
    if (analysisResults.efa) {
        html += '<div class="info-box"><h4>🔍 Factor Analysis Insights</h4><ul>';
        const significantFactors = analysisResults.efa.eigenvalues.filter(
            e => parseFloat(e.eigenvalue) > 1.0
        );
        html += `<li>${significantFactors.length} significant factor(s) identified (eigenvalue > 1.0)</li>`;
        if (significantFactors.length > 0) {
            html += `<li>First ${Math.min(3, significantFactors.length)} factors explain ${significantFactors[Math.min(2, significantFactors.length - 1)].cumulative}% of variance</li>`;
        }
        html += '</ul></div>';
    }
    
    // Recommendations
    html += '<div class="success-box"><h4>💡 Recommendations</h4><ul>';
    html += '<li>Review the correlation matrix to identify multicollinearity</li>';
    html += '<li>Consider dimensionality reduction if many variables are highly correlated</li>';
    if (missingCols.length > 0) {
        html += '<li>Address missing values through imputation or removal</li>';
    }
    html += '<li>Use factor analysis results to identify underlying latent constructs</li>';
    html += '</ul></div>';
    
    html += '</div>';
    
    insightsContent.innerHTML = html;
    document.getElementById('insights').classList.remove('hidden');
}

// ==================== AI Assistant ====================
function setupAI() {
    // AI is already set up in HTML
}

function toggleAI() {
    const assistant = document.getElementById('aiAssistant');
    assistant.classList.toggle('active');
}

document.getElementById('aiToggle').addEventListener('click', toggleAI);

function handleAIKeyPress(event) {
    if (event.key === 'Enter') {
        sendAIMessage();
    }
}

function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addAIMessage('user', message);
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addAIMessage('assistant', response);
    }, 500);
}

function addAIMessage(type, text) {
    const messages = document.getElementById('aiMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${type}`;
    messageDiv.innerHTML = `<strong>${type === 'user' ? 'You' : 'AI Assistant'}:</strong> ${text}`;
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('missing') || lowerMessage.includes('null')) {
        if (analysisResults.eda) {
            const missing = analysisResults.eda.missingData;
            const missingCols = Object.keys(missing).filter(col => missing[col].count > 0);
            if (missingCols.length === 0) {
                return "Great news! Your dataset has no missing values. This means your data quality is excellent and ready for analysis.";
            } else {
                return `I found missing values in ${missingCols.length} column(s): ${missingCols.slice(0, 3).join(', ')}. You may want to consider imputation or removal strategies.`;
            }
        }
        return "Please upload a dataset first, and I'll analyze missing values for you!";
    }
    
    if (lowerMessage.includes('correlation') || lowerMessage.includes('relationship')) {
        if (analysisResults.eda && currentDataFrame.numericColumns.length > 1) {
            return "I've calculated the correlation matrix for all numeric variables. Strong correlations (|r| > 0.7) suggest variables that move together. Check the correlation heatmap in the EDA section!";
        }
        return "Correlation analysis requires at least 2 numeric variables. Upload your data to see correlations!";
    }
    
    if (lowerMessage.includes('factor') || lowerMessage.includes('efa')) {
        if (analysisResults.efa) {
            const sigFactors = analysisResults.efa.eigenvalues.filter(e => parseFloat(e.eigenvalue) > 1.0);
            return `Factor analysis identified ${sigFactors.length} significant factor(s). Factors with eigenvalue > 1.0 are typically retained. Check the scree plot for visualization!`;
        }
        return "EFA analysis requires at least 3 numeric variables. Once you upload data with enough variables, I'll perform factor analysis!";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
        return "I can help you understand: missing data patterns, correlations between variables, factor analysis results, and data quality issues. Just ask me anything about your uploaded dataset!";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! I'm your AI assistant for data analysis. Upload a CSV file and I'll guide you through EDA and EFA insights. What would you like to know?";
    }
    
    return "That's an interesting question! Based on your dataset, I recommend checking the EDA and EFA sections for detailed insights. Feel free to ask me about specific aspects like missing values, correlations, or factor analysis!";
}

// ==================== Navigation ====================
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Scroll to section
            const section = document.getElementById(targetId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ==================== Utility Functions ====================
function showError(message) {
    const uploadStatus = document.getElementById('uploadStatus');
    uploadStatus.innerHTML = `<div class="warning-box"><strong>⚠️ Error:</strong> ${message}</div>`;
    uploadStatus.classList.remove('hidden');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

