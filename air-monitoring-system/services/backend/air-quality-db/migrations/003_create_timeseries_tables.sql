-- SQL statements to create the air_quality_readings and weather_data tables as hypertables

-- Create air_quality_readings table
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

-- Create weather_data table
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