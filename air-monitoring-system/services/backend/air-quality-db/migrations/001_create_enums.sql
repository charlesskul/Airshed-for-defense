CREATE TYPE report_type AS ENUM ('smoke_belching', 'open_burning', 'industrial', 'construction');
CREATE TYPE report_status AS ENUM ('pending', 'verified', 'in_action', 'resolved', 'rejected');
CREATE TYPE user_role AS ENUM ('provincial_admin', 'municipal_admin');
CREATE TYPE prediction_model AS ENUM ('arima', 'sarima', 'prophet', 'random_forest', 'gradient_boosting', 'ensemble');