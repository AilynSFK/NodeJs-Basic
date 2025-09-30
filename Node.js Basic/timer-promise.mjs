import timers from "timers/promises";

for await (const startTime of timers.setInterval(1080, new Date())) {
    console.info(`Timer at ${startTime}`);
}