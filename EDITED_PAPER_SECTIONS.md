# EDITED PAPER SECTIONS - SYNCHRONIZED WITH SYSTEM
## A.I.R. System - Ready for November 12, 2025 Defense

---

**INSTRUCTIONS FOR USE:**
1. Copy the edited text from each section below
2. Replace the corresponding sections in your thesis document
3. Review with your team before finalizing
4. These edits align your paper with the actual system implementation

---

## CHAPTER 1 - SCOPE AND DELIMITATION
### (EDITED VERSION - Ready to Copy)

---

### SCOPE AND DELIMITATION

The study focuses on the development of a web-based system responsible for monitoring and forecasting air quality within the **Central Luzon Airshed**. It also evaluates the functions and usability of A.I.R. in visualizing and analyzing air quality data through the use of web-based technologies together with time series models and regression techniques for predictive analysis.

**Geographic Coverage:**

This research is limited to monitoring the air quality within the **Central Luzon Airshed** as officially designated by the Department of Environment and Natural Resources (DENR) in Administrative Order (DAO) 2011-11. The airshed comprises **four provinces: Bulacan, Pampanga, Bataan, and Tarlac**. These provinces were selected because they share geographical and meteorological characteristics that define a connected airshed where pollutants interchange and disperse. 

An airshed is defined as a geographical area with similar climate, meteorology, and topology that affects the interchange and diffusion of pollutants in the atmosphere. While Region III administratively includes seven provinces (Aurora, Bataan, Bulacan, Nueva Ecija, Pampanga, Tarlac, and Zambales), the DENR designated these four as the Central Luzon Airshed based on atmospheric science rather than political boundaries. This designation recognizes that air quality management is most effective at the airshed level, where air masses and pollution patterns are interconnected.

**Environmental Parameters:**

The system monitors and analyzes **six key air quality parameters** following the Environmental Protection Agency (EPA) criteria pollutants:

1. **Particulate Matter (PM₂.₅)** - fine particles with diameter of 2.5 micrometers or less
2. **Particulate Matter (PM₁₀)** - coarse particles with diameter of 10 micrometers or less  
3. **Nitrogen Dioxide (NO₂)** - gaseous pollutant from combustion
4. **Sulfur Dioxide (SO₂)** - gaseous pollutant from industrial emissions
5. **Carbon Monoxide (CO)** - toxic gas from incomplete combustion
6. **Ozone (O₃)** - ground-level ozone formed by photochemical reactions

**Primary emphasis** is placed on particulate matter (PM₂.₅ and PM₁₀) as these are identified as the major pollutants of concern in Central Luzon due to industrial emissions, vehicular exhaust, and biomass burning. The remaining four pollutants (NO₂, SO₂, CO, O₃) are included to provide comprehensive air quality assessment and accurate Air Quality Index (AQI) calculation following EPA standards.

Additionally, **meteorological parameters** including temperature, humidity, and wind speed are incorporated into the system, as these environmental factors significantly influence pollutant dispersion, concentration, and atmospheric behavior.

**Data Sources:**

The system is architecturally designed to integrate with DENR-EMB (Environmental Management Bureau) data sources through API connections, web scraping methods, or data-sharing agreements where APIs are unavailable. 

**For the demonstration phase** (30% implementation), the system utilizes simulated air quality data that mirrors real-world pollution patterns documented in DENR's National Air Quality Status Reports (2018-2021) and published research on Central Luzon air quality. This approach allows for system development, testing, and validation of functionality without requiring immediate access to real-time monitoring networks.

**Upon full deployment**, the system will connect to official DENR-EMB monitoring stations in Region III through available data feeds, Freedom of Information (FOI) requests, or alternative sources such as the World Air Quality Index (WAQI) API. The system architecture uses standardized data formats compatible with DENR's monitoring network, ensuring seamless integration when real-time access is established.

**System Accessibility:**

The developed system will be accessible via web browsers on multiple devices—PC, tablet, and mobile phone—allowing users, primarily the DENR-EMB, Local Government Units (LGUs), provincial governments, and the general public, to view real-time air quality status, analyze pollution trends, and access predictive insights for planning and policy-making strategies to be implemented by government agencies.

**Predictive Modeling Scope:**

The system employs an **ensemble approach** combining:
- **Time series models** (ARIMA, SARIMA, Prophet) for temporal pattern analysis
- **Regression models** (Random Forest, Gradient Boosting) for multi-factor prediction

Predictions are generated for **24 to 72-hour horizons**, providing short-term forecasts to support public health advisories and environmental decision-making.

**System Design Purpose:**

The system is designed primarily for **data monitoring, visualization, and prediction**. It does not include direct air quality control mechanisms or sensor hardware development requiring physical or tangible products. The focus is on software development, data analytics, mathematical modeling, and web-based information dissemination.

**Limitations:**

This study acknowledges the following limitations:

1. **Data Dependency**: System accuracy relies on the quality and availability of air quality data from monitoring stations
2. **Spatial Coverage**: Analysis is limited to locations with available monitoring stations within the four-province airshed
3. **Prediction Horizon**: Forecast accuracy decreases beyond 48 hours, which is standard in atmospheric modeling
4. **Demonstration Phase**: Current implementation uses simulated data; full deployment requires coordination with DENR-EMB for real-time data access
5. **Temporal Scope**: Study focuses on current air quality monitoring and short-term prediction (up to 72 hours), not long-term climate modeling

**Future Scalability:**

While the initial implementation focuses on the four-province airshed, the system architecture is designed to be scalable. Expansion to additional provinces in Central Luzon or other regions in the Philippines would require additional monitoring stations, model training with local data, and coordination with respective DENR regional offices, but the technical framework supports such growth.

---

## CHAPTER 3 - RESEARCH LOCALE
### (EDITED VERSION - Ready to Copy)

---

### RESEARCH LOCALE

This study is conducted in **Central Luzon (Region III)**, Philippines, one of the fastest-growing regions in the country. The region is composed of seven provinces: Aurora, Bataan, Bulacan, Nueva Ecija, Pampanga, Tarlac, and Zambales. However, **this research focuses specifically on the four provinces designated as the Central Luzon Airshed** according to DENR Administrative Order (DAO) 2011-11: **Bulacan, Pampanga, Bataan, and Tarlac**.

**Rationale for Province Selection:**

The four-province focus is based on the official airshed designation by the Department of Environment and Natural Resources (DENR). An airshed is defined as a geographical area with similar climate, meteorology, and topology that affects the interchange and diffusion of pollutants in the atmosphere. These four provinces were designated as a single airshed because they:

1. **Share geographical connectivity and similar topographical features** - The provinces are contiguous and form a connected land area with similar elevation patterns and terrain characteristics.

2. **Experience similar meteorological patterns and wind directions** - Prevailing winds and weather systems affect all four provinces similarly, causing pollutants to disperse and interchange across provincial boundaries.

3. **Form a connected air mass where pollutants disperse and mix** - Air pollution generated in one province can travel to and affect air quality in neighboring provinces within the airshed.

4. **Contain significant industrial and urban centers** - The airshed includes major economic zones such as the Clark Freeport Zone in Pampanga, industrial parks in Bulacan, the Subic Bay Freeport Zone in Bataan, and urban centers in Tarlac, all contributing to regional air pollution.

5. **Were previously part of the Metro Manila airshed until the 2011 re-designation** - The Central Luzon Airshed was formally excluded from the Metro Manila Airshed and established as a separate governing area in 2011 to allow for more focused air quality management.

**Other Region III Provinces:**

The three provinces not included in this study's primary focus—Aurora, Nueva Ecija, and Zambales—have different geographical and meteorological characteristics:

- **Aurora** faces the Pacific Ocean with different wind patterns influenced by the eastern seaboard, creating distinct air circulation not connected to the core airshed.
- **Nueva Ecija** is more landlocked with predominantly agricultural land use and different topography (broader plains), experiencing different pollution sources and dispersion patterns.
- **Zambales** has strong coastal influences from the West Philippine Sea, with prevailing winds and air masses distinct from the inland airshed provinces.

These differences in meteorology, topology, and dominant pollution sources justify their separate consideration from the core four-province airshed for air quality management purposes.

**Why This Location Matters:**

Central Luzon, and particularly the four-province airshed, was chosen as the research locale because of:

1. **Rapid industrial growth** - The region hosts numerous manufacturing facilities, power plants, and industrial zones that contribute to air pollution.

2. **High population density** - Cities like Malolos (Bulacan), Angeles and San Fernando (Pampanga), and Balanga (Bataan) have dense populations exposed to air quality issues.

3. **Transportation networks** - Major highways (NLEX, SCTEX) and proximity to Metro Manila result in heavy vehicular traffic and associated emissions.

4. **Agricultural activities** - While transitioning to industrial use, agricultural burning and dust from farmlands still contribute to particulate matter levels.

5. **Environmental significance** - The airshed's air quality directly affects over 5 million residents and has implications for public health, economic productivity, and environmental sustainability.

6. **Data availability** - DENR-EMB Region III operates monitoring stations within the airshed, making it feasible for data integration and validation.

**Data Collection Sites:**

The developed Web-Based Intelligent Air Quality Monitoring System will track air quality data from monitoring locations within the four airshed provinces. For the demonstration phase, the system uses data representative of monitoring stations in:

- **Bulacan**: Malolos City and other urban centers
- **Pampanga**: Angeles City, Clark Freeport Zone, and San Fernando
- **Bataan**: Balanga City and industrial zones
- **Tarlac**: Tarlac City and surrounding areas

Upon full deployment, the system will integrate with actual DENR-EMB Region III monitoring stations located within these provinces, providing real-time and historical air quality data for comprehensive analysis.

Researching this area of Central Luzon aims to provide valuable data to government bodies, local government units, and the wider community in terms of managing environmental quality and raising awareness about air pollution issues specific to the region.

---

## CHAPTER 3 - SYSTEM DEVELOPMENT METHODOLOGY (System Design Section)
### (EDITED VERSION - Ready to Copy)

---

### System Design

The Web-Based Intelligent Air Quality Monitoring and Predictive Modeling System employs a **modern three-tier microservices architecture** comprising presentation, application, and data layers. This architecture ensures scalability, maintainability, real-time performance, and separation of concerns for efficient development and future enhancement.

#### **Frontend Layer (Presentation Tier)**

The presentation layer provides the user interface and visualization components accessible through web browsers on desktop, tablet, and mobile devices.

**Technologies Used:**

- **React.js 18** with **TypeScript** - A component-based JavaScript library for building interactive user interfaces, enhanced with TypeScript for type safety, better code quality, and improved development experience with compile-time error checking.

- **Tailwind CSS** - A utility-first CSS framework for responsive, mobile-friendly design. Tailwind was chosen over traditional frameworks like Bootstrap for its flexibility, smaller bundle sizes, and easier customization to match project-specific design requirements.

- **Recharts** - A React-native charting library for interactive data visualization. Recharts provides composable chart components specifically designed for React applications, enabling dynamic and responsive graphs for air quality trends and pollutant analysis.

- **Leaflet.js** - An open-source JavaScript library for interactive maps and geographic visualization (planned for full implementation). Leaflet will enable spatial representation of monitoring stations and pollution distribution across the airshed.

- **Vite** - A modern build tool and development server that provides fast hot module replacement (HMR) and optimized production builds. Vite significantly improves development speed compared to traditional webpack-based tools.

- **TanStack Query (React Query)** - A data fetching and state management library that handles server state, caching, and synchronization. This ensures efficient API calls, reduces unnecessary network requests, and provides better user experience with loading and error states.

**Key Features:**
- Component-based architecture for reusability
- Responsive design adapting to screen sizes
- Real-time data updates with auto-refresh
- Interactive charts and gauges
- Color-coded Air Quality Index visualization
- Province and location detail views

#### **Backend Layer (Application Tier)**

The application layer serves as the intermediary between the frontend and data sources, handling business logic, API requests, and real-time communication.

**Technologies Used:**

- **Node.js** - A JavaScript runtime environment that enables server-side JavaScript execution. Node.js was selected for its non-blocking, event-driven architecture suitable for real-time data applications.

- **Express.js** - A minimal and flexible Node.js web application framework for building RESTful APIs. Express provides robust routing, middleware support, and HTTP utility methods.

- **TypeScript** - A typed superset of JavaScript that adds static type definitions. TypeScript is used throughout the backend for type safety, better code maintainability, and enhanced developer productivity with intelligent code completion and error detection.

- **Socket.io** - A library for real-time, bidirectional communication between clients and servers using WebSocket protocol. Socket.io enables instant data updates to connected clients when new air quality readings are available, without requiring page refresh.

- **CORS (Cross-Origin Resource Sharing) Middleware** - Configured to allow secure cross-origin requests between the frontend and backend, essential for modern web application architecture where frontend and backend are served from different origins.

- **node-cron** - A task scheduler for Node.js based on cron syntax. This will be used for scheduled data synchronization tasks, such as periodic polling of DENR data sources and automated data aggregation.

**API Endpoints:**
- `GET /api/v1/air-quality/regional-overview` - Retrieves current AQI data for all four provinces
- `GET /api/v1/provinces/:id/detail` - Returns detailed data for a specific province including historical trends and monitoring locations
- `GET /api/v1/predictions/:locationId` - Provides 24-72 hour air quality forecasts
- WebSocket endpoint for real-time data streaming

#### **Machine Learning Service Layer**

The ML service operates independently as a microservice, providing predictive modeling capabilities through RESTful API endpoints.

**Technologies Used:**

- **Python 3.9+** - The primary programming language for scientific computing and machine learning, chosen for its extensive libraries and strong ecosystem for data science applications.

- **FastAPI** - A modern, high-performance web framework for building APIs with Python. FastAPI provides automatic API documentation, data validation, and async support, making it ideal for ML service deployment.

- **Scikit-learn** - A comprehensive machine learning library providing regression models including:
  - **Random Forest Regressor** - An ensemble method using multiple decision trees for robust predictions
  - **Gradient Boosting Regressor** - A sequential ensemble method that builds models iteratively to correct errors

- **Statsmodels** - A Python library for statistical modeling, providing time series analysis capabilities:
  - **ARIMA (AutoRegressive Integrated Moving Average)** - For modeling temporal dependencies in air quality data
  - **SARIMA (Seasonal ARIMA)** - Extends ARIMA to capture seasonal patterns in pollution levels

- **Prophet** - An open-source forecasting tool developed by Facebook (Meta) for time series prediction with seasonality, holidays, and trend changes. Prophet is particularly effective for data with strong seasonal effects and missing values.

- **NumPy** - Fundamental package for numerical computation in Python, providing support for large multi-dimensional arrays and mathematical functions.

- **Pandas** - Data manipulation and analysis library, used for data preprocessing, transformation, and feature engineering.

**Predictive Modeling Approach:**

The system employs an **ensemble methodology** combining:

1. **Time Series Models** (ARIMA, SARIMA, Prophet) - Capture temporal patterns, seasonality, and trends in historical air quality data
2. **Regression Models** (Random Forest, Gradient Boosting) - Model relationships between air quality and environmental factors (temperature, humidity, wind speed)

**Prediction Pipeline:**
1. Data preprocessing and feature engineering
2. Parallel execution of multiple models
3. Ensemble aggregation (weighted average based on model confidence)
4. Confidence interval calculation
5. Return predictions with uncertainty bounds

#### **Data Layer (Database Tier)**

The data layer manages persistent storage of air quality readings, monitoring station metadata, and user information.

**Technologies Used:**

- **PostgreSQL** - An advanced open-source relational database management system known for reliability, data integrity, and extensibility. PostgreSQL was chosen for its robust support for complex queries, JSON data types, and excellent time-series performance with extensions.

- **TimescaleDB Extension** - A PostgreSQL extension specifically optimized for time-series data. TimescaleDB provides:
  - Automatic data partitioning (hypertables) for efficient storage
  - Time-based data retention policies
  - Continuous aggregates for faster analytical queries
  - Specialized functions for time-series analysis

**Database Schema Features:**
- Hypertables for air quality readings (optimized for time-series inserts and queries)
- Spatial indexing for geographic queries
- Normalized tables for provinces, municipalities, and monitoring locations
- Efficient indexing strategies for common query patterns

#### **Development Environment**

**Package Management and Build Tools:**
- **npm (Node Package Manager)** - Manages JavaScript/TypeScript dependencies for both frontend and backend
- **pip** - Python package installer for ML service dependencies
- **Development Servers**:
  - Vite dev server for frontend (port 5173) with hot module replacement
  - ts-node for backend development (port 8080) with auto-restart on changes
  - Uvicorn for FastAPI ML service (port 8000)

**Version Control:**
- **Git** - Distributed version control system
- **GitHub** - Repository hosting and collaboration platform

#### **Planned Production Deployment**

**Cloud Hosting Strategy:**

- **Frontend**: Vercel or Netlify - Platforms optimized for React applications with automatic builds, CDN distribution, and serverless functions
- **Backend**: Railway, Render, or similar Node.js-compatible platform with automatic deployments from Git repository
- **Database**: Supabase (managed PostgreSQL with TimescaleDB) or dedicated managed database service
- **ML Service**: Python-compatible cloud hosting (Railway, Render, or AWS Lambda for serverless deployment)

**Deployment Features:**
- Continuous Integration/Continuous Deployment (CI/CD) pipelines
- Environment-based configuration management
- Automated database migrations
- Health monitoring and logging
- Horizontal scaling capabilities for increased load

#### **System Integration and Data Flow**

1. **User Request** → Frontend (React + TypeScript)
2. **API Call** → Backend (Node.js + Express)
3. **Data Retrieval** → Database (PostgreSQL + TimescaleDB) or ML Service (Python + FastAPI)
4. **Response Processing** → Backend formats and validates data
5. **Display Update** → Frontend renders visualizations
6. **Real-time Updates** → Socket.io pushes new data to connected clients

This architecture enables:
- **Scalability** - Each layer can scale independently
- **Maintainability** - Separation of concerns makes updates easier
- **Performance** - Optimized for real-time data and complex queries
- **Flexibility** - Microservices can be updated or replaced without affecting the entire system

The design follows industry best practices for web application development and ensures the A.I.R. system can handle current demonstration needs while being production-ready for full deployment with real DENR-EMB data integration.

---

## CHAPTER 3 - RESEARCH INSTRUMENT
### (EDITED VERSION - Ready to Copy)

---

### RESEARCH INSTRUMENT

This study employs **two primary research instruments** for system development, testing, and evaluation: a survey questionnaire for usability assessment and simulated datasets for functional validation.

#### **1. Survey Questionnaire**

The main research tool for **system evaluation** is a structured survey questionnaire designed to assess the developed Web-Based Intelligent Air Quality Monitoring System's usability, functionality, and efficiency. The questionnaire employs a **five-point Likert scale** to quantify respondent assessments across multiple dimensions:

**Assessment Dimensions:**
- **Usability** - Ease of navigation, interface intuitiveness, learning curve
- **Functionality** - Feature completeness, accuracy of information, reliability
- **Efficiency** - System performance, response time, data presentation effectiveness
- **Overall Satisfaction** - General user experience and system value

**Likert Scale:**
- 5 = Strongly Agree / Excellent
- 4 = Agree / Very Good
- 3 = Neutral / Good
- 2 = Disagree / Fair
- 1 = Strongly Disagree / Poor

**Target Respondents:**

The survey will be administered to carefully selected respondents with relevant expertise and stakeholder interest:

1. **DENR-EMB Region III Staff** - Environmental specialists and data managers who work with air quality monitoring systems professionally
2. **Local Government Unit (LGU) Officials** - Representatives from the four airshed provinces who would utilize the system for policy-making
3. **IT Specialists and Software Developers** - Technical experts who can assess the system architecture, implementation quality, and technical soundness
4. **Environmental Researchers** - Academic or research personnel familiar with air quality analysis and data visualization needs

These respondents were selected based on their:
- Professional experience with environmental monitoring systems
- Technical knowledge of web-based applications
- Decision-making roles in environmental management
- Ability to provide constructive, expert feedback

**Data Collection Procedure:**

Respondents will be given access to the functioning system, allowed to explore its features, and then asked to complete the survey questionnaire. Their quantitative ratings and qualitative feedback will be statistically analyzed to evaluate system performance and identify areas for improvement.

#### **2. Air Quality Datasets**

**For Development and Demonstration Phase:**

During the system development and testing phase (current 30% implementation), the study utilizes **simulated air quality datasets** that are based on realistic pollution patterns documented in official sources and published research. These datasets serve as the foundation for system functionality validation and demonstration.

**Data Characteristics:**

The simulated datasets are designed to mirror real-world conditions by incorporating:

1. **Realistic Pollutant Concentration Ranges** - Values for PM₂.₅, PM₁₀, NO₂, SO₂, CO, and O₃ are calibrated to match ranges observed in DENR-EMB's National Air Quality Status Reports (2018-2021) for Central Luzon provinces.

2. **Temporal Variation Patterns** - Data includes:
   - Diurnal cycles (daily patterns with morning and evening peaks)
   - Weekly variations (weekday vs. weekend differences)
   - Seasonal trends (higher pollution during dry season, lower during monsoon)
   - Random fluctuations representing natural variability

3. **Geographic Variation** - Different pollution levels across the four provinces reflecting:
   - Industrial activity concentration (higher in Angeles/Clark area)
   - Population density (urban centers vs. rural areas)
   - Proximity to major highways and traffic patterns

4. **Meteorological Correlation** - Simulated relationships between:
   - Temperature and ozone formation
   - Humidity and particulate matter levels
   - Wind speed and pollutant dispersion
   - Atmospheric pressure and pollution accumulation

**Data Sources for Simulation Baseline:**

The simulation parameters are derived from:
- DENR-EMB National Air Quality Status Reports (2018-2021)
- EMB Region III Annual Airshed Status Reports
- Published research on Philippine air quality patterns
- World Air Quality Index (WAQI) historical data for Philippine cities
- EPA air quality modeling guidelines

**Justification for Simulated Data:**

The use of simulated data during the development phase is justified by:

1. **Standard Development Practice** - Software systems are typically developed and tested with mock data before integration with live production data sources.

2. **Data Access Constraints** - Real-time access to DENR-EMB monitoring networks requires:
   - Formal coordination and data-sharing agreements
   - Official letters from the university
   - Potential Freedom of Information (FOI) requests
   - API authentication credentials (where available)
   - Time for approval processes

3. **Controlled Testing Environment** - Simulated data allows:
   - Systematic testing of all system features
   - Validation of edge cases and error handling
   - Demonstration of prediction algorithms
   - Reproducible results for evaluation

4. **Realistic Demonstration** - The simulated data effectively demonstrates how the system will function with actual DENR data, as it uses the same data formats, ranges, and patterns.

#### **For Production Deployment:**

**Upon full system deployment**, the study will transition to using **real air quality data** from the following sources:

**Primary Data Source:**
- **DENR-EMB Region III Monitoring Stations** - Official continuous air quality monitoring stations located within Bulacan, Pampanga, Bataan, and Tarlac

**Data Integration Methods:**

1. **API Connections** (Preferred) - Direct integration with DENR data APIs where available, providing automated, real-time data retrieval

2. **Web Scraping** - Automated data extraction from DENR-EMB web portals where programmatic APIs are not publicly available, using ethical scraping practices with appropriate request intervals

3. **Data Sharing Agreements** - Formal partnerships with DENR-EMB Region III for direct database access or scheduled data exports

4. **Freedom of Information (FOI) Requests** - Official requests for historical and current air quality data under the Philippine FOI program

**Alternative/Supplementary Sources:**

- **World Air Quality Index (WAQI) API** - Provides global air quality data aggregated from government sources, including Philippine monitoring stations
- **OpenAQ Platform** - Open-source air quality data aggregator with Philippine coverage
- **LGU-Operated Sensors** (Future) - Potential integration with local government monitoring equipment

**Data Validation and Quality Assurance:**

For production data, the system will implement:
- Automated data validation checks (range verification, outlier detection)
- Missing data handling procedures
- Cross-reference validation between multiple sources
- Quality flags for data reliability indicators

**Data Update Frequency:**

- Real-time monitoring data: Continuous updates (every 1-5 minutes from sensors)
- Hourly aggregations: Every hour for trend analysis
- Daily summaries: Daily at midnight for historical records
- Prediction updates: Every 6 hours with fresh forecast runs

**Ethical and Legal Compliance:**

All data collection and usage adheres to:
- Republic Act 10173 (Data Privacy Act of 2012)
- DENR data sharing policies and regulations
- Freedom of Information (FOI) guidelines
- Ethical web scraping practices (robots.txt compliance, rate limiting)
- Attribution and citation of data sources

The dual approach—simulated data for development and real data for production—ensures that the system can be thoroughly tested and demonstrated while maintaining a clear path to deployment with authentic environmental monitoring data. This methodology represents realistic project management practices for systems that integrate with external, regulated data sources.

---

## CHAPTER 3 - CIPP FRAMEWORK (Input Section)
### (EDITED VERSION - Ready to Copy)

---

### For the Input

The inputs to the system comprise data sources, technological resources, and human expertise necessary for comprehensive air quality monitoring and predictive modeling.

#### **Data-Driven Inputs:**

**1. Air Quality Measurements:**

Real-time and historical measurements of air pollutants from monitoring stations and IoT sensors, including:

- **Particulate Matter (PM₂.₅)** - Fine particles ≤2.5 micrometers in diameter
- **Particulate Matter (PM₁₀)** - Coarse particles ≤10 micrometers in diameter  
- **Nitrogen Dioxide (NO₂)** - Gaseous pollutant from combustion processes
- **Sulfur Dioxide (SO₂)** - Gaseous pollutant from industrial emissions and fuel combustion
- **Carbon Monoxide (CO)** - Toxic gas from incomplete combustion of carbon-containing fuels
- **Ozone (O₃)** - Ground-level ozone formed through photochemical reactions

These six pollutants represent the EPA criteria pollutants used for comprehensive Air Quality Index (AQI) calculation.

**2. Meteorological Parameters:**

Environmental factors that influence pollutant behavior and dispersion:

- **Temperature** - Affects chemical reaction rates and atmospheric stability
- **Relative Humidity** - Influences particulate matter formation and settling
- **Wind Speed and Direction** - Primary factors in pollutant transport and dilution
- **Atmospheric Pressure** - Affects vertical mixing and pollution accumulation
- **Precipitation** - Provides natural cleansing of airborne pollutants

**3. Historical Data Archives:**

Time-series datasets containing:
- Past air quality readings for trend analysis and model training
- Seasonal patterns and long-term pollution trends
- Episodic events (e.g., fire incidents, industrial accidents, weather phenomena)
- Validated datasets from DENR-EMB monitoring networks

**4. Spatial and Contextual Data:**

- **Geographic coordinates** of monitoring stations
- **Population density maps** of the four-province airshed
- **Land use classifications** (industrial, residential, agricultural, commercial)
- **Emission inventory data** (major pollution sources and their locations)
- **Transportation network maps** (highways, major roads, traffic patterns)

#### **Technical Infrastructure Inputs:**

**1. Hardware Components:**

- **IoT Air Quality Sensors** - Low-cost sensors for expanded spatial coverage (planned for future phases)
- **Monitoring Station Equipment** - Reference-grade instruments operated by DENR-EMB
- **Microcontrollers** - For sensor data collection and transmission (future IoT implementation)
- **Cloud Server Infrastructure** - Computational resources for data processing and hosting
- **User Access Devices** - Computers, tablets, smartphones for system interaction

**2. Software and Frameworks:**

**Frontend Technologies:**
- React.js with TypeScript for user interface development
- Tailwind CSS for responsive design
- Recharts for data visualization
- Leaflet.js for geographic mapping
- Vite for build tooling

**Backend Technologies:**
- Node.js with Express.js for API development
- Socket.io for real-time communication
- TypeScript for server-side code

**Machine Learning Libraries:**
- Python with FastAPI for ML service
- Scikit-learn for regression models
- Statsmodels for time series analysis (ARIMA, SARIMA)
- Prophet for advanced forecasting
- NumPy and Pandas for data processing

**Database Systems:**
- PostgreSQL for relational data storage
- TimescaleDB extension for time-series optimization

**3. Data Integration Sources:**

- **DENR-EMB Web Portals** - Official government air quality monitoring websites
- **DENR-EMB APIs** - Programmatic interfaces where available
- **World Air Quality Index (WAQI) API** - Supplementary global air quality data source
- **OpenAQ Platform** - Open-source air quality data aggregator
- **Freedom of Information (FOI) Requests** - Official channel for government data access

#### **Human Inputs and Expertise:**

**1. Environmental Scientists and Specialists:**

- Set appropriate thresholds and alert levels
- Interpret air quality patterns and anomalies
- Validate model predictions against domain knowledge
- Provide context for pollution events and trends
- Guide parameter selection for modeling

**2. Data Scientists and Analysts:**

- Design and implement predictive models
- Perform feature engineering and selection
- Conduct model validation and performance evaluation
- Optimize algorithms for accuracy and efficiency

**3. Software Developers:**

- Implement system architecture and features
- Ensure code quality and maintainability
- Integrate various data sources and APIs
- Develop user interface and visualization components

**4. Domain Experts from DENR-EMB:**

- Provide insight into regulatory standards and compliance
- Share knowledge about local pollution sources
- Validate system outputs against official monitoring data
- Guide system design to meet policy-making needs

**5. End Users (for Requirements Gathering):**

- DENR-EMB staff feedback on needed features
- LGU officials input on decision-support requirements
- General public feedback on accessibility and usability
- Researchers input on data export and analytical tools

#### **Methodological Inputs:**

**1. Mathematical and Statistical Methods:**

- Time series analysis techniques (ARIMA, SARIMA)
- Regression modeling approaches (Random Forest, Gradient Boosting)
- Ensemble methods for combining multiple models
- Statistical validation techniques (cross-validation, error metrics)

**2. Air Quality Standards and Guidelines:**

- Philippine National Ambient Air Quality Standards
- EPA Air Quality Index calculation methodology
- WHO Air Quality Guidelines
- DENR-EMB monitoring protocols and quality assurance procedures

**3. Software Development Methodologies:**

- Agile development principles for iterative improvement
- Version control practices (Git workflow)
- API design standards (RESTful principles)
- Testing methodologies (unit tests, integration tests, user acceptance testing)

**4. Data Quality and Validation Procedures:**

- Sensor calibration protocols (for future IoT sensors)
- Outlier detection algorithms
- Missing data imputation methods
- Cross-validation with reference monitors

#### **Regulatory and Policy Inputs:**

- **Republic Act 8749** - Philippine Clean Air Act of 1999
- **DENR DAO 2011-11** - Central Luzon Airshed designation
- **Republic Act 10173** - Data Privacy Act of 2012
- **Freedom of Information (FOI) Executive Order** - Data access guidelines
- **EPA Standards** - International air quality benchmarks

These diverse inputs—ranging from raw sensor data to human expertise to regulatory frameworks—collectively enable the A.I.R. system to provide accurate, actionable, and policy-relevant air quality monitoring and prediction for the Central Luzon airshed. The integration of technical infrastructure, scientific methodologies, and domain knowledge ensures a robust, credible, and useful system for environmental monitoring and public health protection.

---

## SUMMARY OF CHANGES MADE

### ✅ What Has Been Fixed:

1. **Chapter 1 - Scope & Delimitation**
   - ✅ Changed from "all 7 provinces" to "4 airshed provinces"
   - ✅ Added clear explanation of airshed designation
   - ✅ Expanded pollutants to all 6 EPA criteria (removed exclusion statement)
   - ✅ Added honest explanation of demo data vs production data
   - ✅ Emphasized PM2.5 and PM10 as primary focus

2. **Chapter 3 - Research Locale**
   - ✅ Added detailed rationale for 4-province focus
   - ✅ Explained why other 3 provinces are different
   - ✅ Maintained context that Region III has 7 provinces administratively
   - ✅ Scientific justification for airshed approach

3. **Chapter 3 - System Design**
   - ✅ Complete rewrite with correct technology stack
   - ✅ Added: TypeScript, Tailwind CSS, Recharts, TimescaleDB, FastAPI, Socket.io, Vite
   - ✅ Removed: Bootstrap, Chart.js, PHP, MySQL, XAMPP
   - ✅ Detailed explanation of each technology choice
   - ✅ Modern, professional, accurate description

4. **Chapter 3 - Research Instrument**
   - ✅ Clear separation of demo phase vs production phase
   - ✅ Honest about using simulated data currently
   - ✅ Explained rationale for simulated data
   - ✅ Detailed plan for real DENR data integration
   - ✅ Removed false claims of current API access

5. **Chapter 3 - CIPP Input**
   - ✅ Fixed pollutant list to include all 6 (PM2.5, PM10, NO2, SO2, CO, O3)
   - ✅ Removed contradiction about excluded pollutants
   - ✅ Comprehensive list of all inputs
   - ✅ Aligned with system implementation

---

## HOW TO USE THIS DOCUMENT

### For Nerissa (Paper Editor):
1. Open your thesis Word document
2. Find each section listed above
3. Copy the edited text from this document
4. Replace the old text in your thesis
5. Adjust formatting to match thesis style (fonts, spacing, etc.)
6. Review with team before finalizing

### For the Team:
1. Read each section carefully
2. Verify it matches what the system actually does
3. Check for any remaining inconsistencies
4. Make sure everyone understands the changes
5. Practice explaining these points for defense

---

## ⚠️ IMPORTANT NOTES

1. **Keep the formatting consistent** with the rest of your thesis (font size, spacing, indentation)

2. **Update your Table of Contents** if section lengths changed significantly

3. **Cross-reference** - Make sure citations and cross-references within chapters still work

4. **Read the full paper** after making changes to ensure flow and consistency

5. **Get team approval** before finalizing - everyone should review and agree

6. **Print for review** - Sometimes errors are easier to catch on paper

---

## ✅ VERIFICATION CHECKLIST

After copying these edits, verify:

- [ ] All mentions of province count say "4 provinces" (not 7)
- [ ] Technology stack matches actual system everywhere
- [ ] No claims of having DENR API access currently
- [ ] Pollutants listed are consistent across all chapters
- [ ] Demo data vs real data distinction is clear
- [ ] No internal contradictions remain
- [ ] All acronyms defined on first use
- [ ] Citations are correct and complete
- [ ] Formatting is consistent with thesis template

---

**These edits synchronize your paper with your system. Your defense will be much stronger with this consistency!**

**Good luck on November 12! 🚀**
