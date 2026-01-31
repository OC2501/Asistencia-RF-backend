-- CREATE DATABASE IF NOT EXISTS market
SELECT 'CREATE DATABASE attendance'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'attendance')\gexec