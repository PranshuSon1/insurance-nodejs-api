const os = require('os');

let intervalId = null;

function cpuAverage() {
  const cpus = os.cpus();
  let idle = 0;
  let total = 0;

  for (let cpu of cpus) {
    for (let type in cpu.times) {
      total += cpu.times[type];
    }
    idle += cpu.times.idle;
  }
  return { idle: idle / cpus.length, total: total / cpus.length };
}

function start(checkInterval = 5000, thresholdPercent = 70) {
  let startMeasure = cpuAverage();

  intervalId = setInterval(() => {
    const endMeasure = cpuAverage();

    const idleDifference = endMeasure.idle - startMeasure.idle;
    const totalDifference = endMeasure.total - startMeasure.total;
    const percentageCPU = 100 - Math.round(100 * idleDifference / totalDifference);

    console.log(`CPU Usage: ${percentageCPU}%`);

    if (percentageCPU >= thresholdPercent) {
      console.error(`CPU usage exceeded ${thresholdPercent}%. Exiting process so a supervisor can restart it.`);
      clearInterval(intervalId);
      process.exit(1);
    }

    startMeasure = cpuAverage();
  }, checkInterval);
}

module.exports = { start };