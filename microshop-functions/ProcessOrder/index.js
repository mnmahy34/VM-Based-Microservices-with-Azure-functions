const fetch = require("node-fetch");
module.exports = async function (context, req) {
    const vmIp = "4.205.242.146";
    try {
        const response = await fetch(`http://${vmIp}:5000/api/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        context.res = { status: 200, body: data };
    } catch (err) {
        context.res = { status: 500, body: { error: err.message } };
    }
};