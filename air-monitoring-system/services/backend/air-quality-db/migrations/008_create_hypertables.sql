-- This file contains SQL commands to convert the air_quality_readings and weather_data tables into hypertables, partitioned by the timestamp column.

SELECT create_hypertable('air_quality_readings', 'timestamp', chunk_time_interval => interval '7 days');
SELECT create_hypertable('weather_data', 'timestamp', chunk_time_interval => interval '7 days');