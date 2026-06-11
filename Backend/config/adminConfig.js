import dotenv from 'dotenv';
dotenv.config();

// Define Admin email and password.
// You can change them here directly or set them in your .env file as ADMIN_EMAIL and ADMIN_PASSWORD.
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@careloop.com';
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
