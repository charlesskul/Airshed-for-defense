-- SQL DDL for the A.I.R. project database schema

-- Step 1: Create ENUM types
CREATE TYPE report_type AS ENUM ('smoke_belching', 'open_burning', 'industrial', 'construction');
CREATE TYPE report_status AS ENUM ('pending', 'verified', 'in_action', 'resolved', 'rejected');
CREATE TYPE user_role AS ENUM ('provincial_admin', 'municipal_admin');
CREATE TYPE prediction_model AS ENUM ('arima', 'sarima', 'prophet', 'random_forest', 'gradient_boosting', 'ensemble');

-- Step 2: Create provinces table
CREATE TABLE provinces (
    id SERIAL PRIMARY KEY,
    name VARCHAR UNIQUE NOT NULL,
    region VARCHAR DEFAULT 'Region 3'
);

-- Step 3: Create municipalities table
CREATE TABLE municipalities (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    province_id INTEGER REFERENCES provinces(id)
);

-- Step 4: Create monitoring_locations table
CREATE TABLE monitoring_locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    latitude DECIMAL NOT NULL,
    longitude DECIMAL NOT NULL,
    municipality_id INTEGER REFERENCES municipalities(id),
    is_active BOOLEAN DEFAULT TRUE
);

-- Step 5: Create air_quality_readings table (Hypertable)
CREATE TABLE air_quality_readings (
    timestamp TIMESTAMPTZ NOT NULL,
    location_id INTEGER REFERENCES monitoring_locations(id),
    pm25 FLOAT,
    pm10 FLOAT,
    co2 FLOAT,
    no2 FLOAT,
    so2 FLOAT,
    o3 FLOAT,
    aqi INTEGER,
    PRIMARY KEY (timestamp, location_id)
);

-- Step 6: Create weather_data table (Hypertable)
CREATE TABLE weather_data (
    timestamp TIMESTAMPTZ NOT NULL,
    location_id INTEGER REFERENCES monitoring_locations(id),
    temperature FLOAT,
    humidity FLOAT,
    wind_speed FLOAT,
    wind_direction FLOAT,
    pressure FLOAT,
    PRIMARY KEY (timestamp, location_id)
);

-- Step 7: Create lgu_users table
CREATE TABLE lgu_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR UNIQUE NOT NULL,
    password_hash VARCHAR NOT NULL,
    full_name VARCHAR NOT NULL,
    role user_role,
    province_id INTEGER REFERENCES provinces(id),
    municipality_id INTEGER REFERENCES municipalities(id)
);

-- Step 8: Create community_reports table
CREATE TABLE community_reports (
    id SERIAL PRIMARY KEY,
    report_type report_type,
    description TEXT,
    latitude DECIMAL NOT NULL,
    longitude DECIMAL NOT NULL,
    municipality_id INTEGER REFERENCES municipalities(id),
    status report_status,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    lgu_response TEXT
);

-- Step 9: Create report_images table
CREATE TABLE report_images (
    id SERIAL PRIMARY KEY,
    report_id INTEGER REFERENCES community_reports(id),
    image_url VARCHAR NOT NULL
);

-- Step 10: Create predictions table
CREATE TABLE predictions (
    id SERIAL PRIMARY KEY,
    location_id INTEGER REFERENCES monitoring_locations(id),
    forecast_timestamp TIMESTAMPTZ NOT NULL,
    prediction_timestamp TIMESTAMPTZ DEFAULT NOW(),
    model_type prediction_model,
    pollutant VARCHAR,
    predicted_value FLOAT,
    confidence_lower FLOAT,
    confidence_upper FLOAT
);

-- Step 11: Create indexes
CREATE INDEX idx_municipality_id ON municipalities(province_id);
CREATE INDEX idx_location_id ON monitoring_locations(municipality_id);
CREATE INDEX idx_air_quality_location ON air_quality_readings(location_id);
CREATE INDEX idx_weather_location ON weather_data(location_id);
CREATE INDEX idx_predictions_location ON predictions(location_id, forecast_timestamp);

-- Step 12: Create hypertables
SELECT create_hypertable('air_quality_readings', 'timestamp', chunk_time_interval => interval '7 days');
SELECT create_hypertable('weather_data', 'timestamp', chunk_time_interval => interval '7 days');