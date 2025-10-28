-- SQL statements to create the `lgu_users` table
CREATE TYPE user_role AS ENUM ('provincial_admin', 'municipal_admin');

CREATE TABLE lgu_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR UNIQUE NOT NULL,
    password_hash VARCHAR NOT NULL,
    full_name VARCHAR NOT NULL,
    role user_role,
    province_id INTEGER REFERENCES provinces(id) ON DELETE SET NULL,
    municipality_id INTEGER REFERENCES municipalities(id) ON DELETE SET NULL
);