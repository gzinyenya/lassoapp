"""
Lasso Path Explorer - Interactive Lasso Regression Visualization Tool
A professional Streamlit app for understanding and visualizing Lasso Regression
"""

import streamlit as st
import pandas as pd
import numpy as np
import plotly.graph_objects as go
import plotly.express as px
from sklearn.linear_model import Lasso, LassoCV, Ridge, LinearRegression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
from sklearn.datasets import fetch_california_housing, load_diabetes
import warnings
warnings.filterwarnings('ignore')

# Page configuration
st.set_page_config(
    page_title="Lasso Path Explorer",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for professional styling
st.markdown("""
    <style>
    .main-header {
        font-size: 2.5rem;
        font-weight: bold;
        color: #1f77b4;
        text-align: center;
        margin-bottom: 1rem;
    }
    .sub-header {
        font-size: 1.2rem;
        color: #666;
        text-align: center;
        margin-bottom: 2rem;
    }
    .metric-card {
        background-color: #f0f2f6;
        padding: 1rem;
        border-radius: 0.5rem;
        border-left: 4px solid #1f77b4;
    }
    .info-box {
        background-color: #e3f2fd;
        padding: 1rem;
        border-radius: 0.5rem;
        border-left: 4px solid #2196f3;
        margin: 1rem 0;
    }
    </style>
""", unsafe_allow_html=True)

# Cache data loading functions
@st.cache_data
def load_sample_dataset(dataset_name):
    """Load sample datasets"""
    if dataset_name == "California Housing":
        data = fetch_california_housing(as_frame=True)
        df = data.frame
        target_col = "MedHouseVal"
    elif dataset_name == "Diabetes":
        data = load_diabetes(as_frame=True)
        df = data.frame
        target_col = "target"
    else:
        # Boston Housing (simulated since it's deprecated)
        np.random.seed(42)
        n_samples = 506
        df = pd.DataFrame({
            'CRIM': np.random.exponential(3.6, n_samples),
            'ZN': np.random.exponential(11.4, n_samples),
            'INDUS': np.random.normal(11.1, 6.9, n_samples),
            'NOX': np.random.normal(0.55, 0.12, n_samples),
            'RM': np.random.normal(6.3, 0.7, n_samples),
            'AGE': np.random.normal(68.6, 28.1, n_samples),
            'DIS': np.random.exponential(3.8, n_samples),
            'RAD': np.random.choice(range(1, 25), n_samples),
            'TAX': np.random.normal(408, 168, n_samples),
            'PTRATIO': np.random.normal(18.5, 2.2, n_samples),
            'B': np.random.normal(356, 91, n_samples),
            'LSTAT': np.random.normal(12.7, 7.1, n_samples)
        })
        # Create target based on features
        df['MEDV'] = (df['RM'] * 5 + df['LSTAT'] * -0.5 + 
                      df['NOX'] * -10 + np.random.normal(0, 3, n_samples))
        target_col = "MEDV"
    
    return df, target_col

@st.cache_data
def compute_lasso_path(X, y, alphas):
    """Compute Lasso path for given alpha values"""
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    y_scaled = (y - y.mean()) / y.std()
    
    coefs = []
    for alpha in alphas:
        lasso = Lasso(alpha=alpha, max_iter=2000)
        lasso.fit(X_scaled, y_scaled)
        coefs.append(lasso.coef_)
    
    return np.array(coefs), scaler

@st.cache_data
def compute_cv_scores(X, y, alphas):
    """Compute cross-validation scores for different alpha values"""
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    y_scaled = (y - y.mean()) / y.std()
    
    cv_scores = []
    for alpha in alphas:
        lasso = Lasso(alpha=alpha, max_iter=2000)
        scores = cross_val_score(lasso, X_scaled, y_scaled, 
                                cv=5, scoring='neg_mean_squared_error')
        cv_scores.append(-scores.mean())
    
    return np.array(cv_scores), scaler

def main():
    # Header
    st.markdown('<h1 class="main-header">📊 Lasso Path Explorer</h1>', unsafe_allow_html=True)
    st.markdown('<p class="sub-header">Interactive visualization and analysis of Lasso Regression</p>', 
                unsafe_allow_html=True)
    
    # Sidebar
    with st.sidebar:
        st.header("⚙️ Controls")
        
        # Data source selection
        st.subheader("📁 Data Source")
        data_source = st.radio(
            "Choose data source:",
            ["Sample Dataset", "Upload CSV"],
            help="Select a built-in sample dataset or upload your own CSV file"
        )
        
        # Dataset selection or upload
        if data_source == "Sample Dataset":
            dataset_name = st.selectbox(
                "Select sample dataset:",
                ["California Housing", "Diabetes", "Boston Housing (Simulated)"],
                help="Built-in datasets for demonstration"
            )
            df, default_target = load_sample_dataset(dataset_name)
        else:
            uploaded_file = st.file_uploader(
                "Upload CSV file",
                type=['csv'],
                help="Upload your own dataset in CSV format"
            )
            if uploaded_file is not None:
                try:
                    df = pd.read_csv(uploaded_file)
                    default_target = None
                except Exception as e:
                    st.error(f"Error reading file: {str(e)}")
                    st.stop()
            else:
                st.info("👆 Please upload a CSV file to get started")
                st.stop()
        
        st.divider()
        
        # Alpha range controls
        st.subheader("🎚️ Alpha Range")
        alpha_min = st.slider(
            "Min Alpha (log scale)",
            min_value=-4.0,
            max_value=2.0,
            value=-2.0,
            step=0.1,
            help="Minimum alpha value for Lasso regularization (log scale)"
        )
        alpha_max = st.slider(
            "Max Alpha (log scale)",
            min_value=-4.0,
            max_value=2.0,
            value=1.0,
            step=0.1,
            help="Maximum alpha value for Lasso regularization (log scale)"
        )
        n_alphas = st.slider(
            "Number of Alpha Values",
            min_value=50,
            max_value=200,
            value=100,
            step=10,
            help="Number of alpha values to compute in the path"
        )
        
        st.divider()
        
        # About section
        with st.expander("ℹ️ About Lasso Regression"):
            st.markdown("""
            **Lasso (Least Absolute Shrinkage and Selection Operator)** is a regularization 
            technique that:
            
            - Adds L1 penalty to linear regression
            - Shrinks coefficients toward zero
            - Can set coefficients to exactly zero (feature selection)
            - Helps prevent overfitting
            
            The **regularization path** shows how coefficients change as the penalty 
            parameter α (alpha) increases. Higher alpha = more regularization = fewer features.
            """)
    
    # Main content area
    if df is not None and len(df) > 0:
        # Data Section
        st.header("📊 Data Overview")
        
        col1, col2 = st.columns([2, 1])
        
        with col1:
            st.subheader("Data Preview")
            st.dataframe(df.head(10), use_container_width=True)
        
        with col2:
            st.subheader("Data Statistics")
            st.metric("Rows", len(df))
            st.metric("Columns", len(df.columns))
            st.metric("Missing Values", df.isnull().sum().sum())
        
        # Handle missing values
        if df.isnull().sum().sum() > 0:
            st.warning("⚠️ Dataset contains missing values. They will be dropped.")
            df = df.dropna()
        
        # Feature and target selection
        st.subheader("🎯 Select Target and Features")
        
        col1, col2 = st.columns(2)
        
        with col1:
            target_col = st.selectbox(
                "Target Variable:",
                df.columns,
                index=df.columns.get_loc(default_target) if default_target and default_target in df.columns else 0,
                help="Select the variable you want to predict"
            )
        
        with col2:
            feature_cols = st.multiselect(
                "Feature Variables:",
                [col for col in df.columns if col != target_col],
                default=[col for col in df.columns if col != target_col][:min(10, len(df.columns)-1)],
                help="Select features to use for prediction (can select multiple)"
            )
        
        if len(feature_cols) == 0:
            st.error("❌ Please select at least one feature variable.")
            st.stop()
        
        # Prepare data
        X = df[feature_cols].select_dtypes(include=[np.number])
        y = df[target_col]
        
        # Remove non-numeric features
        non_numeric = [col for col in feature_cols if col not in X.columns]
        if non_numeric:
            st.warning(f"⚠️ Non-numeric features excluded: {', '.join(non_numeric)}")
            feature_cols = list(X.columns)
        
        if len(feature_cols) == 0:
            st.error("❌ No numeric features available. Please select numeric features.")
            st.stop()
        
        X = df[feature_cols]
        
        # Train-test split
        test_size = st.slider("Test Set Size", 0.1, 0.4, 0.2, 0.05, 
                             help="Proportion of data to use for testing")
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=test_size, random_state=42
        )
        
        st.divider()
        
        # Lasso Path Visualization
        st.header("📈 Lasso Regularization Path")
        
        with st.expander("💡 What is a Regularization Path?"):
            st.markdown("""
            The regularization path shows how each feature's coefficient changes as the 
            regularization strength (alpha) increases. As alpha increases:
            - Coefficients shrink toward zero
            - Some coefficients become exactly zero (feature elimination)
            - The model becomes simpler and more interpretable
            
            **Interpretation:**
            - Features that drop to zero early are less important
            - Features that remain non-zero at high alpha are most predictive
            - The path helps you understand feature importance and model complexity trade-offs
            """)
        
        # Compute Lasso path
        alphas = np.logspace(alpha_min, alpha_max, n_alphas)
        coefs_path, scaler = compute_lasso_path(X_train, y_train, alphas)
        
        # Create path plot
        fig_path = go.Figure()
        
        colors = px.colors.qualitative.Set3
        for i, feature in enumerate(feature_cols):
            fig_path.add_trace(go.Scatter(
                x=np.log10(alphas),
                y=coefs_path[:, i],
                mode='lines',
                name=feature,
                line=dict(color=colors[i % len(colors)], width=2),
                hovertemplate=f'<b>{feature}</b><br>' +
                             'Log(Alpha): %{x:.3f}<br>' +
                             'Coefficient: %{y:.4f}<extra></extra>'
            ))
        
        fig_path.add_hline(y=0, line_dash="dash", line_color="gray", opacity=0.5)
        
        fig_path.update_layout(
            title="Lasso Regularization Path",
            xaxis_title="Log₁₀(Alpha)",
            yaxis_title="Coefficient Value",
            hovermode='closest',
            height=500,
            template="plotly_white",
            legend=dict(orientation="v", yanchor="top", y=1, xanchor="left", x=1.02)
        )
        
        st.plotly_chart(fig_path, use_container_width=True)
        
        # Interactive alpha slider
        st.subheader("🎚️ Interactive Alpha Control")
        current_alpha = st.slider(
            "Select Alpha:",
            min_value=float(alpha_min),
            max_value=float(alpha_max),
            value=(alpha_min + alpha_max) / 2,
            step=0.1,
            format="%.2f",
            help="Adjust alpha to see how coefficients change in real-time"
        )
        
        # Compute coefficients at current alpha
        current_alpha_val = 10**current_alpha
        scaler_X = StandardScaler()
        X_train_scaled = scaler_X.fit_transform(X_train)
        y_train_scaled = (y_train - y_train.mean()) / y_train.std()
        
        lasso_current = Lasso(alpha=current_alpha_val, max_iter=2000)
        lasso_current.fit(X_train_scaled, y_train_scaled)
        
        # Display current coefficients
        coef_df = pd.DataFrame({
            'Feature': feature_cols,
            'Coefficient': lasso_current.coef_,
            'Status': ['Eliminated' if abs(c) < 1e-6 else 'Active' for c in lasso_current.coef_]
        }).sort_values('Coefficient', key=abs, ascending=False)
        
        col1, col2 = st.columns([2, 1])
        
        with col1:
            st.dataframe(coef_df, use_container_width=True, hide_index=True)
        
        with col2:
            n_active = (abs(lasso_current.coef_) > 1e-6).sum()
            st.metric("Active Features", f"{n_active}/{len(feature_cols)}")
            st.metric("Eliminated Features", f"{len(feature_cols) - n_active}/{len(feature_cols)}")
        
        st.divider()
        
        # Cross-Validation Optimizer
        st.header("🔍 Cross-Validation Optimizer")
        
        with st.expander("💡 Understanding Cross-Validation"):
            st.markdown("""
            **Cross-Validation (CV)** helps find the optimal alpha value:
            - Splits data into folds and tests each alpha on different folds
            - Lower CV error = better generalization
            - Optimal alpha balances bias and variance
            
            **How to read the plot:**
            - Look for the minimum point (lowest error)
            - Consider the trade-off: too low alpha = overfitting, too high = underfitting
            - The optimal alpha is marked with a vertical line
            """)
        
        # Compute CV scores
        with st.spinner("Computing cross-validation scores..."):
            cv_scores, cv_scaler = compute_cv_scores(X_train, y_train, alphas)
        
        optimal_idx = np.argmin(cv_scores)
        optimal_alpha = alphas[optimal_idx]
        
        # Create CV plot
        fig_cv = go.Figure()
        
        fig_cv.add_trace(go.Scatter(
            x=np.log10(alphas),
            y=cv_scores,
            mode='lines',
            name='CV Error',
            line=dict(color='#1f77b4', width=3),
            hovertemplate='Log(Alpha): %{x:.3f}<br>CV Error: %{y:.4f}<extra></extra>'
        ))
        
        fig_cv.add_vline(
            x=np.log10(optimal_alpha),
            line_dash="dash",
            line_color="red",
            annotation_text=f"Optimal: {optimal_alpha:.4f}",
            annotation_position="top"
        )
        
        fig_cv.update_layout(
            title="Cross-Validation Error vs Alpha",
            xaxis_title="Log₁₀(Alpha)",
            yaxis_title="Mean CV Error (MSE)",
            hovermode='closest',
            height=400,
            template="plotly_white"
        )
        
        st.plotly_chart(fig_cv, use_container_width=True)
        
        # Train model with optimal alpha
        X_train_scaled_cv = cv_scaler.transform(X_train)
        y_train_scaled_cv = (y_train - y_train.mean()) / y_train.std()
        X_test_scaled_cv = cv_scaler.transform(X_test)
        
        lasso_optimal = Lasso(alpha=optimal_alpha, max_iter=2000)
        lasso_optimal.fit(X_train_scaled_cv, y_train_scaled_cv)
        
        # Predictions
        y_train_pred = lasso_optimal.predict(X_train_scaled_cv) * y_train.std() + y_train.mean()
        y_test_pred = lasso_optimal.predict(X_test_scaled_cv) * y_train.std() + y_train.mean()
        
        # Performance metrics
        col1, col2, col3, col4 = st.columns(4)
        
        with col1:
            st.metric("Optimal Alpha", f"{optimal_alpha:.4f}")
        
        with col2:
            st.metric("Train R²", f"{r2_score(y_train, y_train_pred):.4f}")
        
        with col3:
            st.metric("Test R²", f"{r2_score(y_test, y_test_pred):.4f}")
        
        with col4:
            st.metric("Test RMSE", f"{np.sqrt(mean_squared_error(y_test, y_test_pred)):.4f}")
        
        st.divider()
        
        # Prediction Interface
        st.header("🔮 Prediction Interface")
        
        with st.expander("💡 How to Use"):
            st.markdown("""
            Adjust the feature values using the sliders below. The prediction will update 
            in real-time based on the optimal Lasso model. This helps you understand how 
            each feature affects the target variable.
            """)
        
        # Create input sliders for each feature
        st.subheader("Input Feature Values")
        
        input_values = {}
        cols = st.columns(min(3, len(feature_cols)))
        
        for i, feature in enumerate(feature_cols):
            with cols[i % len(cols)]:
                min_val = float(X[feature].min())
                max_val = float(X[feature].max())
                mean_val = float(X[feature].mean())
                input_values[feature] = st.slider(
                    feature,
                    min_value=min_val,
                    max_value=max_val,
                    value=mean_val,
                    step=(max_val - min_val) / 100,
                    help=f"Range: [{min_val:.2f}, {max_val:.2f}]"
                )
        
        # Make prediction
        input_df = pd.DataFrame([input_values])
        input_scaled = cv_scaler.transform(input_df)
        prediction = lasso_optimal.predict(input_scaled)[0] * y_train.std() + y_train.mean()
        
        # Display prediction
        col1, col2 = st.columns([1, 2])
        
        with col1:
            st.markdown("### Prediction Result")
            st.markdown(f'<div class="metric-card"><h2 style="color: #1f77b4; margin: 0;">{prediction:.4f}</h2></div>', 
                       unsafe_allow_html=True)
            st.caption(f"Predicted {target_col}")
        
        with col2:
            # Show feature contributions
            contributions = lasso_optimal.coef_ * (input_scaled[0] - X_train_scaled_cv.mean(axis=0))
            contrib_df = pd.DataFrame({
                'Feature': feature_cols,
                'Contribution': contributions
            }).sort_values('Contribution', key=abs, ascending=False)
            
            fig_contrib = px.bar(
                contrib_df,
                x='Feature',
                y='Contribution',
                title="Feature Contributions to Prediction",
                color='Contribution',
                color_continuous_scale='RdBu',
                color_continuous_midpoint=0
            )
            fig_contrib.update_layout(height=300, template="plotly_white")
            st.plotly_chart(fig_contrib, use_container_width=True)
        
        st.divider()
        
        # Model Comparison
        st.header("⚖️ Model Comparison")
        
        with st.expander("💡 Understanding Model Comparison"):
            st.markdown("""
            Compare different regularization approaches:
            - **Lasso**: L1 regularization, can eliminate features (sparse model)
            - **Ridge**: L2 regularization, shrinks but doesn't eliminate features
            - **OLS**: No regularization, uses all features
            
            Lasso is particularly useful when you have many features and want feature selection.
            """)
        
        # Train all models
        with st.spinner("Training models for comparison..."):
            # Lasso (optimal)
            lasso_model = Lasso(alpha=optimal_alpha, max_iter=2000)
            lasso_model.fit(X_train_scaled_cv, y_train_scaled_cv)
            lasso_test_pred = lasso_model.predict(X_test_scaled_cv) * y_train.std() + y_train.mean()
            
            # Ridge (using same alpha for fair comparison)
            ridge_model = Ridge(alpha=optimal_alpha, max_iter=2000)
            ridge_model.fit(X_train_scaled_cv, y_train_scaled_cv)
            ridge_test_pred = ridge_model.predict(X_test_scaled_cv) * y_train.std() + y_train.mean()
            
            # OLS
            ols_model = LinearRegression()
            ols_model.fit(X_train_scaled_cv, y_train_scaled_cv)
            ols_test_pred = ols_model.predict(X_test_scaled_cv) * y_train.std() + y_train.mean()
        
        # Calculate metrics
        models = {
            'Lasso': {
                'model': lasso_model,
                'pred': lasso_test_pred,
                'coef': lasso_model.coef_
            },
            'Ridge': {
                'model': ridge_model,
                'pred': ridge_test_pred,
                'coef': ridge_model.coef_
            },
            'OLS': {
                'model': ols_model,
                'pred': ols_test_pred,
                'coef': ols_model.coef_
            }
        }
        
        comparison_data = []
        for name, model_data in models.items():
            pred = model_data['pred']
            coef = model_data['coef']
            comparison_data.append({
                'Model': name,
                'R²': r2_score(y_test, pred),
                'RMSE': np.sqrt(mean_squared_error(y_test, pred)),
                'MAE': mean_absolute_error(y_test, pred),
                'Non-Zero Coefs': (abs(coef) > 1e-6).sum(),
                'Total Coefs': len(coef)
            })
        
        comparison_df = pd.DataFrame(comparison_data)
        
        # Display comparison table
        st.dataframe(
            comparison_df.style.format({
                'R²': '{:.4f}',
                'RMSE': '{:.4f}',
                'MAE': '{:.4f}'
            }).highlight_max(subset=['R²'], color='lightgreen')
            .highlight_min(subset=['RMSE', 'MAE'], color='lightgreen')
            .highlight_min(subset=['Non-Zero Coefs'], color='lightblue'),
            use_container_width=True,
            hide_index=True
        )
        
        # Visual comparison
        fig_compare = go.Figure()
        
        for name, model_data in models.items():
            pred = model_data['pred']
            fig_compare.add_trace(go.Scatter(
                x=y_test,
                y=pred,
                mode='markers',
                name=name,
                hovertemplate=f'<b>{name}</b><br>Actual: %{{x:.2f}}<br>Predicted: %{{y:.2f}}<extra></extra>'
            ))
        
        # Perfect prediction line
        min_val = min(y_test.min(), min([m['pred'].min() for m in models.values()]))
        max_val = max(y_test.max(), max([m['pred'].max() for m in models.values()]))
        fig_compare.add_trace(go.Scatter(
            x=[min_val, max_val],
            y=[min_val, max_val],
            mode='lines',
            name='Perfect Prediction',
            line=dict(dash='dash', color='gray')
        ))
        
        fig_compare.update_layout(
            title="Prediction Comparison: Actual vs Predicted",
            xaxis_title="Actual Values",
            yaxis_title="Predicted Values",
            hovermode='closest',
            height=500,
            template="plotly_white"
        )
        
        st.plotly_chart(fig_compare, use_container_width=True)
        
        st.divider()
        
        # Key Insights
        st.header("💡 Key Insights")
        
        n_active_lasso = (abs(lasso_model.coef_) > 1e-6).sum()
        most_important = feature_cols[np.argmax(np.abs(lasso_model.coef_))]
        least_important = [feature_cols[i] for i in range(len(feature_cols)) 
                          if abs(lasso_model.coef_[i]) < 1e-6]
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown("""
            **Model Efficiency:**
            - Lasso selected **{} out of {}** features
            - This represents a **{:.1f}%** reduction in model complexity
            - The model maintains **{:.2f}%** of the test R² performance
            """.format(
                n_active_lasso,
                len(feature_cols),
                (1 - n_active_lasso/len(feature_cols)) * 100,
                r2_score(y_test, lasso_test_pred) / r2_score(y_test, ols_test_pred) * 100
            ))
        
        with col2:
            st.markdown("""
            **Feature Importance:**
            - Most important feature: **{}**
            - Coefficient value: **{:.4f}**
            - {} features were eliminated by Lasso
            """.format(
                most_important,
                lasso_model.coef_[np.argmax(np.abs(lasso_model.coef_))],
                len(least_important)
            ))
        
        # Footer
        st.markdown("---")
        st.markdown("""
        <div style='text-align: center; color: #666; padding: 2rem;'>
            <p><strong>Lasso Path Explorer</strong> - Built with Streamlit</p>
            <p>Explore the power of Lasso Regression for feature selection and regularization</p>
        </div>
        """, unsafe_allow_html=True)

if __name__ == "__main__":
    main()

