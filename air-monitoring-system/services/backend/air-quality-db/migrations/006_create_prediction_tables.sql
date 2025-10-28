-- SQL statements to create the predictions table
CREATE TABLE predictions (
    id SERIAL PRIMARY KEY,
    location_id INTEGER REFERENCES monitoring_locations(id),
    forecast_timestamp TIMESTAMPTZ NOT NULL,
    prediction_timestamp TIMESTAMPTZ DEFAULT NOW(),
    model_type prediction_model_type NOT NULL,
    pollutant VARCHAR,
    predicted_value FLOAT,
    confidence_lower FLOAT,
    confidence_upper FLOAT
);