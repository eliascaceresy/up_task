import connectDB from "../config/db";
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
