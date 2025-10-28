# Air Quality Database Project

This project is designed to manage and analyze air quality and weather data for Central Luzon using a PostgreSQL database with the TimescaleDB extension. The database schema is optimized for time-series data, allowing for efficient storage and querying of environmental data.

## Project Structure

The project is organized into several directories and files:

- **migrations/**: Contains SQL migration files to create the necessary database schema.
  - `001_create_enums.sql`: Creates ENUM types for various fields.
  - `002_create_location_tables.sql`: Creates tables for provinces, municipalities, and monitoring locations.
  - `003_create_timeseries_tables.sql`: Creates hypertables for air quality and weather data.
  - `004_create_user_tables.sql`: Creates the user management tables.
  - `005_create_report_tables.sql`: Creates tables for community reports and associated images.
  - `006_create_prediction_tables.sql`: Creates the predictions table for forecasting data.
  - `007_create_indexes.sql`: Creates indexes to improve query performance.
  - `008_create_hypertables.sql`: Converts specific tables into hypertables.

- **seeds/**: Contains SQL seed files to populate the database with initial data.
  - `001_seed_provinces.sql`: Seeds the provinces table.
  - `002_seed_municipalities.sql`: Seeds the municipalities table.
  - `003_seed_monitoring_locations.sql`: Seeds the monitoring locations table.

- **scripts/**: Contains shell scripts for database setup and management.
  - `setup.sh`: Sets up the database environment and applies migrations.
  - `reset_db.sh`: Resets the database by dropping all tables and reapplying migrations and seeds.

- **schema.sql**: Contains the complete database DDL, including all table definitions and constraints.

- **docker-compose.yml**: Defines services, networks, and volumes for easy deployment of the database environment.

- **.env.example**: Provides an example of the environment variables needed for the application.

## Setup Instructions

1. **Clone the Repository**: 
   ```bash
   git clone <repository-url>
   cd air-quality-db
   ```

2. **Set Up Environment Variables**: 
   Copy the `.env.example` to `.env` and fill in the necessary database connection details.

3. **Run Docker Compose**: 
   Use Docker Compose to set up the database environment.
   ```bash
   docker-compose up -d
   ```

4. **Run Setup Script**: 
   Execute the setup script to create the database and apply migrations.
   ```bash
   ./scripts/setup.sh
   ```

5. **Seed the Database**: 
   After migrations, seed the database with initial data.
   ```bash
   psql -U <username> -d <database> -f seeds/001_seed_provinces.sql
   psql -U <username> -d <database> -f seeds/002_seed_municipalities.sql
   psql -U <username> -d <database> -f seeds/003_seed_monitoring_locations.sql
   ```

## Usage

Once the database is set up and seeded, you can start querying the data for analysis or integrate it with your application for real-time monitoring of air quality and weather conditions.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.