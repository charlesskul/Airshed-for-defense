# A.I.R. THESIS CORRECTIONS - READY TO COPY-PASTE TEXT
**For: ALEJO, CALAYAG, GAMIDO, PANGAN, SANTOS**  
**Date: November 7, 2025**  
**Status: CRITICAL - Must implement before submission**

---

## HOW TO USE THIS DOCUMENT

1. Open your thesis Word document
2. Find the section marked "ORIGINAL (INCORRECT)"
3. Select and delete the old text
4. Copy the "CORRECTED" text from this document
5. Paste into your thesis
6. Check the formatting (subscripts, italics, etc.)
7. Mark completed in the checklist

**IMPORTANT:** Make a backup copy of your original thesis first!

---

# CHAPTER 1 CORRECTIONS

## 1. TITLE PAGE - Subtitle

### ORIGINAL (INCORRECT):
```
A SMART WEB MONITORING AND PREDICTIVE MODELING SYSTEM FOR 
CENTRAL LUZON'S AIRSHED USING TIME SERIES MODEL AND REGRESSION
```

### CORRECTED:
```
A SMART WEB MONITORING AND PREDICTIVE MODELING SYSTEM FOR 
CENTRAL LUZON'S AIRSHED USING TIME SERIES AND ENSEMBLE 
MACHINE LEARNING MODELS
```

---

## 2. INTRODUCTION - Airshed Provinces (Page 1)

### ORIGINAL (INCORRECT):
```
The region's airshed, composed of the provinces namely, Bulacan, 
Pampanga, Bataan and Tarlac, serves as the significant areas, 
because its location is highly experiencing a sudden increase of 
pollutants over years.
```

### CORRECTED:
```
The Central Luzon airshed, as designated by DENR Administrative 
Order (DAO) 2011-11, is composed of four provinces: Bataan, 
Bulacan, Pampanga, and Tarlac. These provinces were selected as 
significant areas because their interconnected meteorological 
conditions and urban-industrial development patterns result in 
shared air quality challenges and a documented increase in 
pollutant concentrations over recent years.
```

---

## 3. INTRODUCTION - Final Paragraph (Page 4)

### FIND THIS TEXT:
```
through the use of predictive modeling using simple regression 
and time series analysis which can help to obtain the objectives 
through scientific and mathematical approach to understand 
different pollutant trends.
```

### REPLACE WITH:
```
through the use of predictive modeling employing time series 
forecasting (Prophet model) and ensemble machine learning 
techniques (Gradient Boosting Regressor) which provide a robust, 
scientific, and mathematical approach to understanding and 
forecasting pollutant concentration trends across multiple 
temporal horizons.
```

---

## 4. INTRODUCTION - Final Paragraph (Last Sentence, Page 4)

### FIND THIS TEXT:
```
The study entitled "A.I.R. (An Intelligent Response): A Smart Web 
Monitoring and Predictive Modeling System for Central Luzon's 
Airshed Using Time Series Model and Regression." - a web-based 
system that provides a visualization of air quality data within 
the cover geographical area, that forecasts future trends using 
mathematical modelling techniques.
```

### REPLACE WITH:
```
The study entitled "A.I.R. (An Intelligent Response): A Smart Web 
Monitoring and Predictive Modeling System for Central Luzon's 
Airshed Using Time Series and Ensemble Machine Learning Models" 
develops a web-based system that provides comprehensive 
visualization of air quality data across the four-province airshed, 
incorporating real-time monitoring, interactive mapping, and 
multi-horizon forecasting using advanced time series and ensemble 
machine learning techniques.
```

---

## 5. STATEMENT OF THE PROBLEM - Question 4 (Page 5)

### ORIGINAL (INCORRECT):
```
4. What environmental parameters such as PM₂.₅, PM₁₀, NO₂, 
temperature, humidity, and wind speed, should be incorporated to 
the web-based system in order to obtain accuracy in analyzing 
the air quality in the scope region?
```

### CORRECTED:
```
4. What environmental parameters such as particulate matter 
(PM₂.₅, PM₁₀), gaseous pollutants (CO₂, NO₂, SO₂, O₃), and 
meteorological variables (temperature, humidity, wind speed, 
wind direction, atmospheric pressure), should be incorporated 
into the web-based system to ensure accuracy in analyzing air 
quality within the Central Luzon airshed?
```

---

## 6. STATEMENT OF THE PROBLEM - Question 5 (Page 5)

### ORIGINAL (INCORRECT):
```
5. What mathematical model(s) should the researchers use to 
achieve a result with predictive accuracy in terms of monitoring 
the air quality in Central Luzon?
```

### CORRECTED:
```
5. What mathematical and machine learning models should be 
employed to achieve optimal predictive accuracy for air quality 
forecasting in Central Luzon, and how should these models be 
combined in an ensemble approach?
```

---

## 7. SIGNIFICANCE OF THE STUDY (Page 6)

### ORIGINAL (INCORRECT):
```
The study entitled "A.I.R. (An Intelligent Response): A Smart Web 
Monitoring and Predictive Modeling System for Central Luzon's 
Airshed Using Time Series Model and Regression." aims to develop 
a web-based system to monitor, analyze and predict the air quality 
around the airshed of Central Luzon in accordance to the given 
type of pollutant (PM₂.₅, PM₁₀, NO₂) through the use of 
mathematical modeling techniques such as simple regression and 
time series.
```

### CORRECTED:
```
The study entitled "A.I.R. (An Intelligent Response): A Smart Web 
Monitoring and Predictive Modeling System for Central Luzon's 
Airshed Using Time Series and Ensemble Machine Learning Models" 
aims to develop a web-based system to monitor, analyze, and 
predict air quality throughout the Central Luzon airshed by 
tracking all six EPA criteria pollutants (PM₂.₅, PM₁₀, CO₂, NO₂, 
SO₂, O₃) along with comprehensive meteorological parameters. The 
system employs advanced mathematical modeling techniques including 
time series forecasting (Prophet) and ensemble machine learning 
(Gradient Boosting Regressor) to provide accurate multi-horizon 
predictions.
```

---

## 8. SCOPE AND DELIMITATION - COMPLETE REPLACEMENT (Pages 7-8)

### DELETE ENTIRE SECTION FROM:
```
"The study focuses on the development..."
```
### TO:
```
"...or any sensor hardware utilization that requires physical or 
tangible product."
```

### REPLACE WITH THIS COMPLETE NEW TEXT:

```
The study focuses on the development of a web-based system 
responsible for monitoring and forecasting air quality within 
the Central Luzon airshed. It evaluates the functionality and 
usability of A.I.R. in visualizing and analyzing air quality 
data through modern web technologies, coupled with time series 
and ensemble machine learning models for predictive analysis.

Environmental Parameters and Data Sources

The system monitors all six Environmental Protection Agency (EPA) 
criteria pollutants to provide comprehensive air quality 
assessment:

Pollutants Measured:
• Particulate Matter: PM₂.₅ (fine particles ≤ 2.5 μm), PM₁₀ 
  (coarse particles ≤ 10 μm)
• Gaseous Pollutants: Carbon Dioxide (CO₂), Nitrogen Dioxide 
  (NO₂), Sulfur Dioxide (SO₂), Ground-level Ozone (O₃)

Meteorological Variables:
• Temperature (°C)
• Relative Humidity (%)
• Wind Speed (m/s)
• Wind Direction (degrees)
• Atmospheric Pressure (hPa)

Primary data is sourced from the Department of Environment and 
Natural Resources - Environmental Management Bureau (DENR-EMB) 
Region III monitoring stations, supplemented by third-party 
validated air quality indices where applicable.

Geographic Coverage

The study is specifically limited to the Central Luzon Airshed 
as designated by DENR Administrative Order (DAO) 2011-11, which 
comprises four provinces: Bataan, Bulacan, Pampanga, and Tarlac.

While Region III encompasses seven provinces (Aurora, Bataan, 
Bulacan, Nueva Ecija, Pampanga, Tarlac, and Zambales), the 
airshed designation focuses on these four provinces due to their 
shared meteorological patterns, interconnected air quality 
dynamics, and documented inter-provincial pollutant transport. 
This airshed boundary was established following scientific 
assessment of wind patterns, topography, and emission source 
distribution in the region.

System Accessibility and Features

The developed system is accessible via web browsers on desktop 
computers, tablets, and mobile devices, enabling diverse 
stakeholders—including DENR-EMB, Local Government Units (LGUs), 
provincial governments, and the general public—to:

• View real-time air quality status with color-coded Air Quality 
  Index (AQI) indicators
• Analyze historical pollution trends across multiple time scales 
  (24 hours, 7 days, 30 days)
• Access multi-horizon predictive forecasts (24h, 48h, 72h) 
  generated by ensemble models
• Submit community reports for pollution incidents (smoke 
  belching, open burning, industrial emissions)
• Receive automated health advisories based on current AQI levels

Real-time and historical air quality information is retrieved 
through integration with DENR-EMB data sources, ensuring 
consistent and up-to-date environmental monitoring. The system 
employs WebSocket technology (Socket.io) to provide live updates 
to connected users without requiring manual page refreshes.

System Scope Limitations

The system is designed primarily for data monitoring, 
visualization, and prediction. The following are explicitly 
excluded from the scope:

• Direct air quality control mechanisms or emission reduction 
  hardware
• Physical sensor deployment or custom IoT hardware development
• Chemical speciation analysis of particulate matter composition
• Source apportionment modeling beyond basic emission 
  categorization
• Air quality modeling for provinces outside the Central Luzon 
  airshed boundary

The predictive models focus on forecasting pollutant 
concentrations and AQI values rather than causal analysis of 
specific emission sources or atmospheric chemistry simulations.
```

---

# CHAPTER 3 CORRECTIONS

## 9. RESEARCH DESIGN - Add Paragraph (After pollutant list)

### INSERT THIS NEW PARAGRAPH:

```
In alignment with comprehensive air quality monitoring standards, 
the system also tracks additional pollutants (CO₂, SO₂, O₃) and 
meteorological variables (wind direction, atmospheric pressure) 
to provide a complete environmental assessment conforming to EPA 
criteria pollutant guidelines. This expanded monitoring scope 
enables more robust predictive modeling and comprehensive health 
risk assessment.
```

---

## 10. RESEARCH LOCALE - Complete Replacement

### DELETE CURRENT TEXT (Both paragraphs about provinces)

### REPLACE WITH:

```
RESEARCH LOCALE

This study is conducted within the Central Luzon Airshed, which 
is geographically located in Region III of the Philippines. 
Region III (Central Luzon) is one of the fastest-growing regions 
in the country and is composed of seven provinces: Aurora, Bataan, 
Bulacan, Nueva Ecija, Pampanga, Tarlac, and Zambales.

However, the Central Luzon Airshed, as officially designated by 
the Department of Environment and Natural Resources (DENR) through 
Administrative Order (DAO) 2011-11, encompasses only four provinces: 
Bataan, Bulacan, Pampanga, and Tarlac. This airshed designation is 
based on scientific assessment of shared meteorological conditions, 
interconnected air circulation patterns, and common pollution 
source characteristics that cause these four provinces to function 
as a unified air quality management zone.

These provinces were selected for study because they represent a 
diverse mix of urban centers (Metro Manila adjacent areas in 
Bulacan and Pampanga), industrial zones (Bataan's Freeport), and 
agricultural lands (Tarlac), experiencing rapid development in 
manufacturing, transportation, and commercial activities—all 
significant contributors to regional air pollution. The airshed 
framework allows for more effective air quality management 
compared to individual provincial approaches, as pollutants 
emitted in one province frequently transport to neighboring areas 
within the same airshed.

The developed Web-Based Intelligent Air Quality Monitoring System 
tracks air quality data in real-time from monitoring stations and 
official data provided by DENR-EMB Region III. Researching this 
designated airshed area aims to provide valuable data to government 
bodies and to the wider community for effective environmental 
management and public awareness.
```

---

## 11. SYSTEM DESIGN - COMPLETE REPLACEMENT

### DELETE ENTIRE "System Design" PARAGRAPH

### REPLACE WITH THIS COMPLETE NEW TEXT:

```
System Design

The A.I.R. system employs a modern three-tier microservices 
architecture consisting of three independent but interconnected 
services: frontend presentation layer, backend application layer, 
and machine learning service layer. This architecture enables 
horizontal scaling, independent service deployment, and separation 
of concerns between user interface, business logic, and 
computational modeling.

Frontend Layer - Presentation Service

The presentation layer is built using React 18 with TypeScript, 
providing type safety and improved developer experience. The build 
system utilizes Vite as the development server and bundler, 
offering fast hot module replacement (HMR) during development.

User Interface Framework:
• Styling: Tailwind CSS utility-first framework for responsive 
  design across desktop, tablet, and mobile devices
• Component Architecture: React functional components with hooks 
  for state management
• UI Components: Custom components built with accessibility 
  standards and reusable design patterns

Data Visualization Libraries:
• Recharts: React-based charting library for rendering time-series 
  line charts, bar charts, and area charts displaying pollutant 
  trends and AQI historical data
• Leaflet.js: Interactive mapping library with custom marker 
  clustering for visualizing monitoring station locations with 
  color-coded AQI indicators

State Management and Data Fetching:
• TanStack Query (React Query): Server state management library 
  providing caching, background refetching, and optimistic updates 
  for API data
• Axios: HTTP client for RESTful API communication with the backend 
  service
• Socket.io Client: WebSocket client library enabling real-time 
  bidirectional communication for live air quality updates

Backend Layer - Application Service

The application layer is implemented using Node.js runtime with 
Express.js framework, written in TypeScript for type safety and 
maintainability.

Core Technologies:
• Express.js: Web application framework providing RESTful API 
  endpoints for data retrieval, user authentication, and report 
  management
• TypeScript: Statically-typed superset of JavaScript enabling 
  early error detection and improved code documentation
• Socket.io: WebSocket server for broadcasting real-time air 
  quality updates to connected clients, organized into rooms by 
  geographic scope (region, province, municipality, location)

Authentication and Security:
• JSON Web Tokens (JWT): Token-based authentication for LGU user 
  sessions with 90-day expiration
• bcryptjs: Password hashing library using bcrypt algorithm for 
  secure credential storage
• CORS middleware: Cross-Origin Resource Sharing configuration for 
  secure frontend-backend communication

Scheduled Tasks:
• node-cron: Job scheduler for automated data synchronization 
  (every 30 minutes) and weekly model retraining tasks

Machine Learning Service Layer

A separate Python-based microservice handles all predictive 
modeling tasks, implemented using FastAPI framework for 
high-performance asynchronous request handling.

ML Framework and Libraries:
• FastAPI: Modern Python web framework with automatic API 
  documentation (OpenAPI/Swagger)
• Prophet: Facebook's time series forecasting library incorporating 
  seasonality (daily, weekly, yearly) and Philippine holiday effects
• scikit-learn: Machine learning library providing Gradient Boosting 
  Regressor and preprocessing utilities
• pandas & numpy: Data manipulation and numerical computation 
  libraries for feature engineering
• statsmodels: Statistical modeling library (optional ARIMA/SARIMA 
  implementations for model comparison)
• joblib: Model serialization library for saving and loading trained 
  models from disk

Model Architecture:

The system employs an ensemble approach combining two complementary 
modeling techniques:

1. Time Series Component - Prophet Model:
   • Decomposes time series into trend, seasonality, and holiday 
     effects
   • Handles missing data and outliers robustly
   • Provides uncertainty intervals (confidence bounds)
   • Trained on 2 years of historical hourly data per 
     location-pollutant pair

2. Regression Component - Gradient Boosting:
   • Ensemble method building sequential decision trees
   • Features: meteorological variables, temporal encodings (hour, 
     day, month), lag features (1h, 24h), rolling statistics (24h 
     mean, std)
   • Iterative multi-step prediction for forecast horizons beyond 
     single time steps
   • Captures non-linear relationships between predictors and 
     pollutant levels

3. Ensemble Combination:
   • Final prediction = 0.5 × Prophet forecast + 0.5 × Gradient 
     Boosting prediction
   • Combined confidence intervals calculated from individual model 
     uncertainties
   • Optimized for 24-hour, 48-hour, and 72-hour forecast horizons

Data Layer - Database Management

The system utilizes PostgreSQL 14+ as the relational database 
management system, enhanced with the TimescaleDB extension for 
optimized time-series data handling.

Database Technologies:
• PostgreSQL: Open-source relational database with ACID compliance, 
  advanced indexing, and JSON support
• TimescaleDB: PostgreSQL extension providing hypertables—
  automatically partitioned tables optimized for time-series queries

Key Design Features:
• Hypertables: air_quality_readings and weather_data tables 
  partitioned by time for efficient range queries
• Time-based Functions: time_bucket() for aggregating hourly data 
  into daily/weekly averages; last() for retrieving most recent 
  readings per location
• Composite Primary Keys: (timestamp, location_id) ensuring unique 
  readings per station per time point
• Foreign Key Relationships: Normalized schema with provinces → 
  municipalities → monitoring_locations → readings hierarchy

System Integration and Data Flow

Air quality data is acquired through scheduled integration with 
DENR-EMB Region III data sources. The backend service executes 
automated data synchronization tasks every 30 minutes:

1. Data Acquisition: HTTP requests to DENR-EMB API or web portal
2. AQI Calculation: Backend computes individual pollutant AQI using 
   Philippine/EPA breakpoint tables; overall AQI determined as 
   maximum across all pollutants
3. Data Storage: Readings inserted into TimescaleDB hypertables 
   with conflict resolution (upsert on duplicate timestamps)
4. Real-time Broadcast: New readings emitted via Socket.io to 
   relevant rooms (region:3, province:X, location:Y)
5. Alert Generation: If AQI ≥ 101 (Unhealthy for Sensitive Groups), 
   alert records created and broadcast

This architecture enables organized, efficient, and horizontally 
scalable real-time air quality monitoring, visualization, and 
predictive modeling for the Central Luzon airshed.
```

---

## 12. DEPLOYMENT AND MAINTENANCE - Complete Replacement

### DELETE CURRENT TEXT:
```
"The system will be locally hosted using XAMPP..."
```

### REPLACE WITH:

```
Deployment and Maintenance

The A.I.R. system supports multiple deployment strategies depending 
on infrastructure requirements and scale:

Development Environment:

During development and testing, services run independently on their 
designated ports:
• Frontend: Port 5173 (Vite development server)
• Backend: Port 8080 (Express.js server)
• ML Service: Port 8000 (FastAPI/Uvicorn server)
• Database: Port 5432 (PostgreSQL with TimescaleDB)

Production Deployment Options:

Option 1 - Containerized Deployment (Recommended):
• Docker containers for each microservice ensure consistent 
  environments across development, staging, and production
• Docker Compose orchestrates multi-container setup with defined 
  service dependencies
• Container orchestration (Kubernetes) enables horizontal scaling 
  based on load
• Facilitates continuous integration/continuous deployment (CI/CD) 
  pipelines

Option 2 - Traditional Server Deployment:
• Frontend: Static build (npm run build) deployed to web server 
  (Nginx, Apache) or hosting platform (Vercel, Netlify)
• Backend: Node.js application server managed by process manager 
  (PM2) behind reverse proxy (Nginx)
• ML Service: Python application served via Uvicorn/Gunicorn ASGI 
  server
• Database: PostgreSQL server with TimescaleDB extension installed, 
  configured with appropriate backup strategies

Maintenance Procedures:

Ongoing system maintenance encompasses:
• Bug Fixes: Issue tracking and resolution through version control 
  (Git) with testing protocols before production deployment
• Feature Enhancements: Incremental feature development based on 
  stakeholder feedback and usage analytics
• Performance Optimization: Database query optimization, caching 
  strategy improvements, and API response time monitoring
• Security Updates: Regular dependency updates to address 
  vulnerabilities; SSL/TLS certificate renewal for encrypted 
  communications
• Model Retraining: Automated weekly retraining of ML models using 
  latest historical data to maintain prediction accuracy
• Data Backup: Scheduled database backups with point-in-time 
  recovery capability to prevent data loss

System health monitoring includes logging (application logs, error 
tracking via Sentry or similar platforms) and performance metrics 
(API response times, database query performance, real-time 
connection counts).
```

---

## 13. NEW SECTION TO ADD: Predictive Modeling Methodology

### INSERT AFTER "System Development Methodology" section:

```
Predictive Modeling Methodology

The A.I.R. system's forecasting capability is built upon an 
ensemble approach that combines time-series analysis with gradient 
boosting regression. This dual-model architecture leverages the 
strengths of both temporal pattern recognition and multi-feature 
regression to produce robust air quality predictions.

Data Preprocessing Pipeline

Before model training and prediction, raw air quality and 
meteorological data undergo systematic preprocessing:

1. Missing Value Handling:
   • Forward fill for short gaps (< 3 hours) assuming temporal 
     continuity
   • Linear interpolation for moderate gaps (3-12 hours)
   • Exclusion of days with > 50% missing data to prevent model 
     bias

2. Outlier Detection and Removal:
   • Z-score method: Remove readings where |z| > 3 standard 
     deviations from mean
   • Domain validation: Flag physically impossible values (e.g., 
     negative concentrations, humidity > 100%)

3. Temporal Resampling:
   • Aggregate irregular readings to consistent hourly frequency 
     using mean values
   • Ensures uniform time intervals required by time-series models

4. Feature Engineering:
   • Temporal Features: Hour of day (0-23), day of week (0-6), 
     month (1-12), is_weekend (binary)
   • Lag Features: Previous 1-hour value, previous 24-hour value 
     (same time yesterday)
   • Rolling Statistics: 24-hour rolling mean, 24-hour rolling 
     standard deviation
   • Meteorological Features: Temperature, humidity, wind speed, 
     wind direction, pressure

Time Series Model - Prophet

Prophet, developed by Facebook's Core Data Science team, is an 
additive regression model particularly suited for time series with 
strong seasonal patterns and multiple seasonality scales.

Model Components:
y(t) = g(t) + s(t) + h(t) + εₜ

where:
• g(t) = piecewise linear or logistic growth trend
• s(t) = seasonal components (daily, weekly, yearly)
• h(t) = holiday and special event effects
• εₜ = error term (normally distributed noise)

Configuration for Air Quality Forecasting:

Seasonality:
• Daily seasonality (Fourier order = 10): Captures morning/evening 
  traffic peaks
• Weekly seasonality (Fourier order = 3): Models weekday vs. 
  weekend patterns
• Yearly seasonality (Fourier order = 10): Accounts for dry/wet 
  season variations

Holidays: Philippine national and regional holidays loaded as 
regressors to model reduced traffic/industrial activity

Uncertainty Intervals: Bayesian framework provides 80% confidence 
intervals (yhat_lower, yhat_upper)

Training Process:
1. Extract 2 years of historical hourly data for specific 
   location-pollutant pair
2. Format as DataFrame with columns: ds (datetime), y (pollutant 
   concentration)
3. Fit Prophet model: model.fit(df)
4. Generate future dataframe for forecast horizon (24h, 48h, or 72h)
5. Predict: forecast = model.predict(future_df)

Regression Model - Gradient Boosting

Gradient Boosting is an ensemble learning method that builds a 
strong predictor by combining multiple weak learners (typically 
decision trees) in a sequential manner, where each new tree 
corrects errors made by previous trees.

Algorithm:
1. Initialize model with constant prediction: F₀(x) = ȳ
2. For m = 1 to M (number of trees):
   • Compute residuals: rᵢₘ = yᵢ - Fₘ₋₁(xᵢ) for all samples i
   • Fit regression tree hₘ(x) to residuals
   • Update model: Fₘ(x) = Fₘ₋₁(x) + ν · hₘ(x) where ν is learning 
     rate
3. Final model: Fₘ(x)

Hyperparameters:
• Number of estimators: 100 trees
• Learning rate (ν): 0.1 (controls contribution of each tree)
• Max depth: 5 (limits tree complexity to prevent overfitting)
• Min samples split: 10 (minimum samples required to split internal 
  node)

Multi-Step Forecasting:

For forecast horizons beyond 1 hour, an iterative prediction 
strategy is employed:
1. Predict next hour using current features
2. Update lag features with predicted value
3. Increment temporal features (hour += 1)
4. Repeat for desired number of steps ahead

Ensemble Combination

The final prediction combines both models using a weighted 
averaging approach:

Ensemble Prediction = 0.5 × Prophet Forecast + 0.5 × Gradient 
Boosting Prediction

Confidence intervals for the ensemble are calculated by combining 
individual model uncertainties:
• Lower Bound = 0.5 × yhat_lower_Prophet + 0.5 × Lower_GB
• Upper Bound = 0.5 × yhat_upper_Prophet + 0.5 × Upper_GB

Model Training and Retraining

Initial Training:
• Performed for each active monitoring location (40-50 stations)
• Separate models trained for primary pollutants: PM₂.₅ and PM₁₀
• Training data: Last 2 years of historical readings
• Models serialized using joblib and saved to disk: 
  models/location_X/pm25_prophet.joblib

Automated Retraining:
• Schedule: Weekly (Sundays at 2:00 AM) via node-cron
• Process: Fetch latest data, retrain all models, evaluate 
  performance metrics
• Validation: Calculate MAE, RMSE, R² on hold-out test set (most 
  recent 2 weeks)
• Deployment: Replace old models if validation metrics show 
  improvement or maintain accuracy

Model Evaluation Metrics

Performance is assessed using standard regression metrics:

• Mean Absolute Error (MAE): MAE = (1/n)Σ|yᵢ - ŷᵢ|
  Measures average magnitude of prediction errors in original units 
  (μg/m³)

• Root Mean Squared Error (RMSE): RMSE = √[(1/n)Σ(yᵢ - ŷᵢ)²]
  Penalizes large errors more heavily than MAE

• Coefficient of Determination (R²): R² = 1 - [Σ(yᵢ - ŷᵢ)²]/[Σ(yᵢ - ȳ)²]
  Proportion of variance in pollutant levels explained by the model
  Ranges from 0 to 1, where 1 indicates perfect prediction

Temporal Cross-Validation

To prevent data leakage and ensure realistic performance estimates, 
temporal cross-validation is employed:
• Training set: First 80% of chronologically ordered data
• Validation set: Next 10% (tune hyperparameters)
• Test set: Final 10% (held-out for final evaluation)
• Never use future data to predict past values
• Avoid random shuffling that breaks temporal dependencies

This rigorous methodology ensures the A.I.R. system provides 
accurate, reliable, and scientifically sound air quality forecasts 
for decision-makers and the public in Central Luzon.
```

---

## 14. NEW SECTION TO ADD: System Features and Capabilities

### INSERT AFTER "System Design" section:

```
Key System Features and Capabilities

The A.I.R. system incorporates multiple integrated features 
designed to serve diverse stakeholder needs, from public awareness 
to government decision-making support.

1. Real-Time Air Quality Monitoring

• Live Data Updates: WebSocket-based real-time updates delivered 
  to connected users without requiring page refresh
• Automated Synchronization: Backend service fetches new readings 
  from DENR-EMB sources every 30 minutes via scheduled tasks 
  (node-cron)
• Geographic Scope Filtering: Users can view air quality at regional 
  (all Central Luzon), provincial (single province), or 
  location-specific (individual monitoring station) levels
• AQI Calculation: Automatic computation of pollutant-specific and 
  overall Air Quality Index using Philippine/EPA breakpoint tables
• Color-Coded Indicators: Visual representation using standardized 
  AQI color scale:
  - Good (0-50): Green
  - Moderate (51-100): Yellow
  - Unhealthy for Sensitive Groups (101-150): Orange
  - Unhealthy (151-200): Red
  - Very Unhealthy (201-300): Purple
  - Hazardous (301+): Maroon

2. Interactive Data Visualization

Interactive Map (Leaflet.js):
• Displays 40-50 monitoring locations across 4 airshed provinces
• Color-coded markers indicate current AQI level at each station
• Marker clustering for improved readability in dense areas
• Click-to-view popups showing location name, current AQI, and link 
  to detailed view
• Filter by province to focus on specific geographic areas
• Basemap with street/satellite view toggle

Time-Series Charts (Recharts):
• Line charts displaying pollutant concentration trends
• Multiple time range selections: 24 hours (hourly data), 7 days 
  (6-hour intervals), 30 days (daily aggregates)
• Interactive tooltips showing exact values on hover
• Reference lines indicating WHO/EPA guideline limits
• Responsive design adapting to screen size

Forecast Visualization:
• Overlaid historical (solid line) and predicted (dashed line) data
• Shaded confidence interval bands showing prediction uncertainty
• Vertical reference line marking transition from historical to 
  forecast data
• Peak AQI highlighting with timestamp annotation

Analytics Dashboard:
• Calendar heatmap showing daily air quality intensity over months
• Hour-of-day bar chart revealing diurnal pollution patterns
• Province ranking horizontal bar chart for comparative analysis
• Multi-province trend comparison line charts

3. Predictive Analytics and Forecasting

• Multi-Horizon Predictions: Generate forecasts for 24-hour, 
  48-hour, or 72-hour time windows
• Pollutant-Specific Models: Separate predictions for each tracked 
  pollutant (PM₂.₅, PM₁₀, etc.)
• Ensemble Approach: Combines Prophet time-series forecasts with 
  Gradient Boosting regression predictions
• Uncertainty Quantification: Provides confidence intervals 
  indicating prediction reliability
• Model Comparison: Optional display showing performance of 
  individual models (ARIMA, Prophet, Random Forest, Gradient 
  Boosting, Ensemble)
• On-Demand Generation: Predictions computed when requested, using 
  pre-trained models loaded from disk

4. Community Engagement - Public Reporting System

Incident Report Submission:
• Report types: Smoke belching, open burning, industrial emissions, 
  construction dust
• Location capture via browser geolocation API or manual pin-drop 
  on map
• Reverse geocoding to determine municipality automatically
• Text description field (500 character limit)
• Optional image upload (1-3 photos, max 5MB each, stored in 
  Cloudinary/S3)

Public Report Viewing:
• Filterable list of community reports by province, municipality, 
  and status
• Status categories: Pending, Verified, In Action, Resolved, 
  Rejected
• Color-coded status badges for quick visual scanning
• Pagination for efficient browsing of large report volumes

5. LGU Management Portal

Secure Authentication:
• JWT-based token authentication with 90-day expiration
• bcryptjs password hashing for credential security
• Role-based access control: Provincial Administrator or Municipal 
  Administrator

Jurisdiction-Based Access:
• Provincial admins view all reports within their province
• Municipal admins view only reports within their municipality
• Automatic filtering ensures data privacy and relevance

Report Management Dashboard:
• Summary statistics: New reports, In Action, Resolved (current 
  month)
• Sortable/filterable table of reports under jurisdiction
• Status update dropdown with validation (only authorized changes 
  allowed)
• LGU response text field for communicating actions taken
• Real-time notifications via WebSocket when new reports arrive in 
  jurisdiction

Detailed Report View Modal:
• Full description and metadata (date, location, type)
• Image gallery with enlargeable thumbnails
• Small embedded map showing exact incident location
• Response history tracking (audit log of status changes)

6. Health Advisory System

• Automated Advisory Generation: System displays health 
  recommendations based on current AQI level
• Category-Specific Guidance:
  - Good (0-50): Air quality is satisfactory; air pollution poses 
    little or no risk
  - Moderate (51-100): Air quality is acceptable; unusually 
    sensitive individuals should consider limiting prolonged 
    outdoor exertion
  - Unhealthy for Sensitive Groups (101-150): Sensitive groups 
    (children, elderly, people with respiratory/heart conditions) 
    should limit prolonged outdoor exertion
  - Unhealthy (151-200): Everyone may begin to experience health 
    effects; sensitive groups should avoid prolonged outdoor 
    exertion
  - Very Unhealthy (201-300): Health alert; everyone should limit 
    prolonged outdoor exertion
  - Hazardous (301+): Health warning; everyone should avoid all 
    outdoor physical activity
• Alert Generation: When AQI reaches Unhealthy threshold (≥101), 
  system creates alert records and broadcasts via WebSocket to 
  relevant geographic rooms

7. Data Export and Accessibility

• CSV Export: Download historical data and analytics results for 
  offline analysis
• RESTful API: Programmatic access for researchers and developers 
  (GET endpoints for readings, locations, forecasts)
• Responsive Web Design: Accessible on desktop (1920×1080), tablet 
  (768×1024), and mobile (375×667) devices
• Cross-Browser Compatibility: Tested on Chrome, Firefox, Safari, 
  Edge

These integrated features collectively enable the A.I.R. system to 
serve as a comprehensive platform for environmental monitoring, 
public engagement, and evidence-based policy formulation in the 
Central Luzon airshed.
```

---

# GLOBAL FIND & REPLACE OPERATIONS

Run these replacements in the **ENTIRE DOCUMENT** (Ctrl+H in Word, "Replace All"):

| FIND THIS | REPLACE WITH |
|-----------|--------------|
| PM₂.₅, PM₁₀, NO₂ | PM₂.₅, PM₁₀, CO₂, NO₂, SO₂, and O₃ |
| temperature, humidity, and wind speed | temperature, humidity, wind speed, wind direction, and atmospheric pressure |
| simple regression and time series | time series forecasting (Prophet) and ensemble machine learning (Gradient Boosting) |
| Bootstrap and React.js | Tailwind CSS and React 18 with TypeScript |
| Chart.js and Leaflet.js | Recharts and Leaflet.js |
| MySQL database | PostgreSQL with TimescaleDB extension |
| PHP or Node.js | Node.js with Express framework using TypeScript |
| locally hosted using XAMPP | deployed using containerization or Node.js runtime with PostgreSQL database |

**IMPORTANT:** After running Find & Replace, manually check that subscripts (₂, ₃, ₅, ₁₀) are still formatted correctly!

---

# VERIFICATION CHECKLIST

After making all corrections, check these items:

## Chapter 1:
- [ ] Title uses "Ensemble Machine Learning Models"
- [ ] Introduction mentions 4 provinces with DAO 2011-11 reference
- [ ] All pollutant lists show 6 pollutants
- [ ] All weather lists show 5 parameters
- [ ] Problem Question 4 lists all 6 pollutants + 5 weather params
- [ ] Problem Question 5 mentions "ensemble approach"
- [ ] Significance section updated with correct models
- [ ] Scope & Delimitation completely replaced
- [ ] No mention of "excluded pollutants"
- [ ] Geographic scope always says "4 provinces"

## Chapter 3:
- [ ] Research Locale clarifies Region III vs Airshed
- [ ] System Design completely replaced with correct tech stack
- [ ] Frontend: Tailwind, Recharts, TypeScript mentioned
- [ ] Backend: Node.js, Express, TypeScript mentioned
- [ ] Database: PostgreSQL + TimescaleDB (NOT MySQL)
- [ ] ML Service: Python, FastAPI, Prophet, Gradient Boosting
- [ ] Deployment section mentions Docker/Node.js (NOT XAMPP)
- [ ] New "Predictive Modeling Methodology" section added
- [ ] New "System Features" section added
- [ ] No mention of Bootstrap, Chart.js, PHP, or XAMPP anywhere

---

# FINAL NOTES

**Time Required:** 4-6 hours for careful implementation

**Division of Work (Suggested):**
- Person 1: Chapter 1 corrections (Items 1-8)
- Person 2: Chapter 3 Research sections (Items 9-10)
- Person 3: Chapter 3 System Design (Items 11-12)
- Person 4: New sections (Items 13-14)
- Person 5: Global Find & Replace + Verification

**After Completion:**
1. Save as new file: "THESIS_CORRECTED_Nov7_2025.docx"
2. Run spell check
3. Check all subscripts are formatted correctly
4. Have someone else review using the checklist
5. Generate PDF and compare side-by-side with old version

**You've got this! Your system is excellent—now your thesis will match it!**
