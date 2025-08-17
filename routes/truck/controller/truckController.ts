import { pool } from "../../../config/db";

// POST-endpoint: add trucks 
const addTruck = async (req: any, res: any) => {
    try {
        // console.log("Added a truck");
        // return res.status(200).json({ "message": "Added a truck!" })
        const { name } = req.body;

        if (!name) {
            return res.status(418).json({ "message": "Name not sent!" });
        }

        const query = `
            INSERT INTO truck (truck_name) VALUES ($1)
            RETURNING truck_id, truck_name;
        `;

        const result = await pool.query(query, [name]);
        const newTruck = result.rows[0];

        console.log("Truck has been added")
        return res.status(200).json(newTruck);
    } catch (error) {
        console.error("Error while adding a truck: ", error);
        return res.status(500).json({ "message": "Error while adding a truck" });
    }
}

// GET-endpoint: View all trucks
const viewTrucks = async (req: any, res: any) => {
    try {
        const query = `
            SELECT * FROM truck;
        `;

        const result = await pool.query(query)
        console.log("successfully retrieved truck data!")
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error("Error in retrieving trucks: ", error);
        return res.status(500).json({ "message": "Error in retrieving trucks" });
    }
}

export {
    addTruck,
    viewTrucks
}