const logger = require("../lib/logger");
const config = require("../config/config");

function isDirectUSDTTransfer(logEntry) {
    try {
        const txTo = logEntry.txs[0].toAddress.toLowerCase();
        if (txTo !== config.usdtContractAddress.toLowerCase()) {
            logger.info(`TX to address mismatch: ${txTo}`);
            return false;
        }

        const txInput = logEntry.txs[0].input;
        if (!txInput.startsWith(config.transferMethodId)) {
            logger.info(`TX input method ID mismatch`);
            return false;
        }

        const transferLog = logEntry.logs.find(
            (log) =>
                log.topic0.toLowerCase() === config.transferEventSignature.toLowerCase() &&
                log.address.toLowerCase() === config.usdtContractAddress.toLowerCase() &&
                log.topic2.toLowerCase().endsWith(config.bridgeContractAddress.toLowerCase().slice(2))
        );

        if (!transferLog) {
            logger.info('No matching Transfer event found');
            return false;
        }
        console.log(`raaannnn`)
        const yourContractLogs = logEntry.logs.find(
            (log) => log.address.toLowerCase() === config.bridgeContractAddress.toLowerCase()
        );

        if (yourContractLogs) {
            logger.info('Logs from your contract found');
            return false;
        }

        return true;
    } catch (error) {
        logger.error(`Error in isDirectUSDTTransfer: ${error.message}`, { stack: error.stack });
        return false;
    }
}

async function makeKWALAtransfer(logEntry) {
    try {
        const recipient = logEntry.erc20Transfers[0].from;
        const amount = logEntry.erc20Transfers[0].value;

        logger.info(`Initiating KWALA transfer for ${recipient} with amount ${amount}`);

        const response = await fetch(config.kwalaApi, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                enrollment_id: recipient,
                usdt: amount.toString(),
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`KWALA API failed: ${JSON.stringify(data)}`);
        }

        logger.info(`KWALA transfer successful: ${JSON.stringify(data)}`);
        return data;
    } catch (error) {
        logger.error(`KWALA transfer failed: ${error.message}`, { stack: error.stack });
        throw error;
    }
}

module.exports = { isDirectUSDTTransfer, makeKWALAtransfer };