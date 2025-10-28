-- SQL statements to create the provinces, municipalities, and monitoring_locations tables

-- Create provinces table
CREATE TABLE provinces (
    id SERIAL PRIMARY KEY,
    name VARCHAR UNIQUE NOT NULL,
    region VARCHAR DEFAULT 'Region 3'
);

-- Create municipalities table
CREATE TABLE municipalities (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    province_id INTEGER REFERENCES provinces(id)
);

-- Create monitoring_locations table
CREATE TABLE monitoring_locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    latitude DECIMAL NOT NULL,
    longitude DECIMAL NOT NULL,
    municipality_id INTEGER REFERENCES municipalities(id),
    is_active BOOLEAN DEFAULT TRUE
);