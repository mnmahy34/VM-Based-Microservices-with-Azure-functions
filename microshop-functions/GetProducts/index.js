const fetch = require("node-fetch");
module.exports = async function (context, req) {
    const vmIp = "4.205.242.146";
    try {
        const response = await fetch(`http://${vmIp}:3000/api/products`);
        const data = await response.json();
        context.res = { status: 200, body: data };
    } catch (err) {
        context.res = { status: 500, body: { error: err.message } };
    }
};