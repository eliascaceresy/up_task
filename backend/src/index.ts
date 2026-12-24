// Load dynamically so TypeScript does not include the config file outside src in its program.
const connectDB = require("../config/db").default;
import server from "./server";
import colors from "colors";

const port = process.env.PORT || 4000;

connectDB();

const startServer = async () => {
  server.listen(port, () => {
    console.log(colors.cyan(`El sevidor esta en ${port}`));
  });
};

void startServer();
