// Archivo: server.js
const express = require('express');
const app = express();
const PORT = 8080;

app.get('/api/payment/status', (req, res) => {
    res.status(200).json({
        service: "PaymentGateway-API",
        status: "Operativo",
        transaction: "Aprobada",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[DevOps] Microservicio PaymentGateway corriendo en el puerto ${PORT}`);
});
