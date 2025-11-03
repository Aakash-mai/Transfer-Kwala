const dotenv = require("dotenv");
dotenv.config();

module.exports = {
    port: process.env.PORT || 4000,
    databaseUrl: process.env.DATABASE_URL,
    kwalaApi: process.env.KWALA_API,
    usdtContractAddress: process.env.USDT_CONTRACT_ADDRESS,
    bridgeContractAddress: process.env.BRIDGE_CONTRACT_ADDRESS,
    transferEventSignature: process.env.TRANSFER_EVENT_SIGNATURE,
    transferMethodId: process.env.TRANSFER_METHOD_ID
};