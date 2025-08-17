import { pool } from "../../../config/db";

// POST-endpoint: add a listing
const addListing = async (req: any, res: any) => {
    try {
        // console.log("Added a truck");
        // return res.status(200).json({ "message": "Added a truck!" }) 
        const { start_date, end_date, source, destination, amount, truck_id } = req.body;

        if (!start_date || !end_date || !source || !destination || !amount || !truck_id) {
            return res.status(500).json({ "message": "One or two fields missing" })
        }

        // check whether the truck_id is valid 
        const validTruck = `
            SELECT * FROM truck WHERE truck_id = $1;
        `;
        const validTrucks = await pool.query(validTruck, [truck_id])
        if (validTrucks.rowCount == 0) {
            return res.status(400).json({ "message": "Truck ID does not exist" });
        }

        const query = `
            INSERT INTO listing (start_date, end_date, start_point, destination, amount, truck_id) VALUES (
                $1, $2, $3, $4, $5, $6
            ) RETURNING list_id, start_date, end_date, start_point, destination, amount, truck_id, status;
        `;

        const result = await pool.query(query, [start_date, end_date, source, destination, amount, truck_id])
        const newListing = result.rows[0];
        console.log("successfully added a listing")
        return res.status(200).json(newListing);

    } catch (error) {
        console.error("Error while adding a truck: ", error);
        return res.status(500).json({ "message": "Error while adding a truck" });
    }
}

// GET-endpoint: view all listing
const viewListings = async (req: any, res: any) => {
    try {
        // console.log("Added a truck");
        // return res.status(200).json({ "message": "Added a truck!" })
        const query = `
            SELECT * FROM listing;
        `;

        const result = await pool.query(query)
        console.log("successfully retrieved all the listings!")
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error("Error while adding a truck: ", error);
        return res.status(500).json({ "message": "Error while adding a truck" });
    }
}

export {
    addListing,
    viewListings
}