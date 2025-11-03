const express = require("express")
const pool = require("./config/db");
const logger = require("./lib/logger.js");
const config = require("./config/config.js");
const transferRoute = require("./routes/transfer.js")

const app = express();
const PORT = config.port || 4000
app.use(express.json());

app.use("/transfer", transferRoute);

async function startServer() {
    app.get("/health", (req, res) => {
        res.json({ status: "ok" });
    });

    app.listen(PORT, () => {
        logger.info(`Server running on port ${PORT}`);
    });
}

startServer();