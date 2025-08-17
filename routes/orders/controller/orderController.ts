import { pool } from "../../../config/db";

// endpoint: booking a truck
const bookTruck = async (req: any, res: any) => {
    try {
        const { userId, listId, amount } = req.body;
        console.log(amount);

        if (!userId || !listId || !amount) {
            return res.status(400).json({ message: "userID or listID or amount not found" })
        }

        const listQuery = `
            SELECT * FROM listing WHERE list_id = $1 
        `;
        const listResult = await pool.query(listQuery, [listId])
        if (listResult.rowCount == 0) {
            return res.status(400).json({ "message": "ListID does not exist" })
        }

        const getListIDstatus = `
            SELECT status FROM listing WHERE list_id = $1;
        `;
        const statusRes = await pool.query(getListIDstatus, [listId])
        if (statusRes.rows[0].status == true) {
            return res.status(400).json({ message: "List already booked!" })
        }

        const userQuery = `
            SELECT * FROM users WHERE user_id = $1;
        `;
        const userResult = await pool.query(userQuery, [userId])
        if (userResult.rowCount == 0) {
            return res.status(400).json({ message: "userID does not exist" })
        }

        const amountQuery = `
            SELECT amount FROM listing WHERE list_id = $1;
        `;
        const amountResult = await pool.query(amountQuery, [listId])
        if (amountResult.rows[0].amount > amount) {
            return res.status(400).json({ message: "Purchase denied!" })
        }

        const query = `
            INSERT INTO orders (list_id, user_id, payment) VALUES ($1, $2, $3)
            RETURNING order_id, list_id, user_id, payment;
        `;
        const result = await pool.query(query, [listId, userId, amount])
        const order = result.rows[0]

        const updateStatus = `
            UPDATE listing SET status = true WHERE list_id = $1;
        `;
        await pool.query(updateStatus, [listId])

        console.log("Order has been placed successfully!")
        return res.status(200).json(order);
    } catch (error) {
        console.error("Error while booking: ", error);
        return res.status(500).json({ message: "Error while booking" })
    }
}

const viewOrders = async (req: any, res: any) => {
    try {
        const query = `
            SELECT * FROM orders;
        `;
        const result = await pool.query(query);
        console.log("successfully retrieved all orders")
        return res.status(200).json(result.rows)

    } catch (error) {
        console.error("Error while retrieving orders: ", error);
        return res.status(500).json({ message: "Error while retrieving orders" })
    }
}

export {
    bookTruck,
    viewOrders
}