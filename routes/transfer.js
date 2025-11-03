const express = require("express");
const router = express.Router();
const { pool } = require("../config/db");
const logger = require("../lib/logger");
const { isDirectUSDTTransfer, makeKWALAtransfer } = require("../services/transferService")

router.post("/", async (req, res) => {
    try {
        console.log(req.body);
        logger.info(JSON.stringify(req.body));
        if (req.body.confirmed == 'true') {
            logger.info(`Transaction is confirmed!`);
            return res.send("Transaction is confirmed!");
        }
        const ans = isDirectUSDTTransfer(req.body);
        logger.info(`is direct usdt transfer: ${ans}`);
        if (ans) {
            await makeKWALAtransfer(req.body);
        }
        res.send("Received Event!")
    } catch (err) {
        logger.error("Error ", err);
        res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
    }
});
module.exports = router;