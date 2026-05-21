require("dotenv").config();
const PORT = process.env.PORT || 3055;

const app = require("./src/app");
const { printLogCustom } = require("./src/helpers/print-log");

const server = app.listen(PORT, () => {
  printLogCustom(`SERVER STARTED:`, PORT);
});
