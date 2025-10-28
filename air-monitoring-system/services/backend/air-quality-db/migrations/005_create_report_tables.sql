-- SQL statements to create the community_reports and report_images tables

-- Create ENUM type for report_type
CREATE TYPE report_type AS ENUM ('smoke_belching', 'open_burning', 'industrial', 'construction');

-- Create ENUM type for report status
CREATE TYPE report_status AS ENUM ('pending', 'verified', 'in_action', 'resolved', 'rejected');

-- Create community_reports table
CREATE TABLE community_reports (
    id SERIAL PRIMARY KEY,
    report_type report_type NOT NULL,
    description TEXT,
    latitude DECIMAL NOT NULL,
    longitude DECIMAL NOT NULL,
    municipality_id INTEGER REFERENCES municipalities(id),
    status report_status NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    lgu_response TEXT
);

-- Create report_images table
CREATE TABLE report_images (
    id SERIAL PRIMARY KEY,
    report_id INTEGER REFERENCES community_reports(id),
    image_url VARCHAR NOT NULL
);