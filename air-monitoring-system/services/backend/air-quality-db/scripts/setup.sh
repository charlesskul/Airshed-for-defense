#!/bin/bash

# Set environment variables
DB_NAME="air_quality_db"
DB_USER="your_db_user"
DB_PASSWORD="your_db_password"
DB_HOST="localhost"
DB_PORT="5432"

# Create the database
echo "Creating database: $DB_NAME"
psql -U $DB_USER -h $DB_HOST -p $DB_PORT -c "CREATE DATABASE $DB_NAME;"

# Run migrations
echo "Applying migrations..."
for migration in ../migrations/*.sql; do
    psql -U $DB_USER -h $DB_HOST -p $DB_PORT -d $DB_NAME -f "$migration"
done

# Seed the database
echo "Seeding the database..."
for seed in ../seeds/*.sql; do
    psql -U $DB_USER -h $DB_HOST -p $DB_PORT -d $DB_NAME -f "$seed"
done

echo "Database setup completed."