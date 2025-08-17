import dotenv from "dotenv"
import pg from 'pg';

dotenv.config()

export const pool = new pg.Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: String(process.env.DB_PASSWORD),
    port: parseInt(process.env.DB_PORT || '5432'),
})

const connectDB = async () => {
    try {
        await pool.connect();
        console.log("Database connected successfully");
    } catch (error) {
        console.error('Database connection error:', error);
    }
}

const createTables = async () => {
    try {
        await userTable();
        await truckTable();
        await listingTable();
        await orderTable();
    } catch (error) {
        console.error("Error creating the order table: ", error);
    }
}

const userTable = async () => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS users (
                user_id SERIAL PRIMARY KEY,
                user_name VARCHAR(50) NOT NULL
            );
        `;

        await pool.query(query);
    } catch (error) {
        console.error("Error creating the User Table: ", error)
    }
}

const orderTable = async () => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS orders (
                order_id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL,
                list_id INTEGER NOT NULL,
                payment INTEGER NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(user_id),
                FOREIGN KEY (list_id) REFERENCES listing(list_id)
            );
        `;

        await pool.query(query)
    } catch (error) {
        console.error("Error creating the order table: ", error);
    }
}

const truckTable = async () => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS truck (
                truck_id SERIAL PRIMARY KEY,
                truck_name VARCHAR(30) NOT NULL
            );
        `;

        await pool.query(query)
    } catch (error) {
        console.error("Error creating the order table: ", error);
    }
}

const listingTable = async () => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS listing (
                list_id SERIAL PRIMARY KEY,
                start_date DATE NOT NULL,
                end_date DATE NOT NULL,
                start_point VARCHAR(30) NOT NULL,
                destination VARCHAR(30) NOT NULL,
                amount INTEGER NOT NULL,
                status BOOLEAN NOT NULL DEFAULT false,
                truck_id INTEGER NOT NULL,  
                FOREIGN KEY (truck_id) REFERENCES truck(truck_id)
            );
        `;

        await pool.query(query);
    } catch (error) {
        console.error("Error creating the Listing Table: ", error);
    }
}

export {
    connectDB,
    createTables,
}