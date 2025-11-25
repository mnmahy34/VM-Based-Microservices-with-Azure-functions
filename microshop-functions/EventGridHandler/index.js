module.exports = async function (context, eventGridEvent) {
    context.log("Event received:", JSON.stringify(eventGridEvent));
    context.res = { status: 200 };
};