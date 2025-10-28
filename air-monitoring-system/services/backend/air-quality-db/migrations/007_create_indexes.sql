CREATE INDEX idx_air_quality_readings_location ON air_quality_readings(location_id);
CREATE INDEX idx_weather_data_location ON weather_data(location_id);
CREATE INDEX idx_predictions_location_forecast ON predictions(location_id, forecast_timestamp);
CREATE INDEX idx_community_reports_municipality ON community_reports(municipality_id);
CREATE INDEX idx_lgu_users_province ON lgu_users(province_id);
CREATE INDEX idx_lgu_users_municipality ON lgu_users(municipality_id);