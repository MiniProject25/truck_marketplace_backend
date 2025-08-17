import { pool } from "../../../config/db";

// POST-endpoint: create a user
const createUser = async (req: any, res: any) => {
    try {
        const { userName } = req.body;

        const query = `
            INSERT INTO users (user_name) VALUES ($1)
            RETURNING user_id, user_name;
        `;

        const result = await pool.query(query, [userName]);
        const newUser = result.rows[0];

        console.log("User created successfully!");
        return res.status(200).json(newUser);

    } catch (error) {
        console.log("Error while creating user: ", error)
        return res.status(500).json({ "message": error });
    }
}

// GET-endpoint: view all users
const viewUsers = async (req: any, res: any) => {
    try {
        const query = `SELECT * FROM users`;
        const result = await pool.query(query);

        console.log("Fetched truckers successfully!");
        res.status(200).json(result.rows);

    } catch (error) {
        console.log("Error in displaying users: ", error)
        res.status(500).json({ "message": error });
    }
}

export {
    createUser,
    viewUsers
}