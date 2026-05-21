const chalk = require("chalk").default;

function printLog(message) {
  const line = "-".repeat(message.length + 8);

  console.log(`
${line}
|   ${message}   |
${line}
  `);
}

function printLogCustom(type = "", message = "", color = "blue") {
  const line = "-".repeat(
    type.toString().length + message.toString().length + 11,
  );
  console.log(line);
  console.log("|   ", chalk[color].visible(type), message, "   |");
  console.log(line);
}

module.exports = {
  printLog,
  printLogCustom,
};
