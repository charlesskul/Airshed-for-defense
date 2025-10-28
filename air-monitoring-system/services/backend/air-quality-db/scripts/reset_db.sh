#!/bin/bash

# This script resets the database by dropping all tables and reapplying migrations and seeds.

# Set the database connection details
DB_NAME="your_database_name"
DB_USER="your_database_user"
DB_HOST="localhost"
DB_PORT="5432"

# Drop the existing database
echo "Dropping existing database..."
psql -U $DB_USER -h $DB_HOST -p $DB_PORT -c "DROP DATABASE IF EXISTS $DB_NAME;"

# Create a new database
echo "Creating new database..."
psql -U $DB_USER -h $DB_HOST -p $DB_PORT -c "CREATE DATABASE $DB_NAME;"

# Apply migrations
echo "Applying migrations..."
for migration in ../migrations/*.sql; do
    psql -U $DB_USER -h $DB_HOST -p $DB_PORT -d $DB_NAME -f "$migration"
done

# Seed the database
echo "Seeding the database..."
for seed in ../seeds/*.sql; do
    psql -U $DB_USER -h $DB_HOST -p $DB_PORT -d $DB_NAME -f "$seed"
done

echo "Database reset complete."