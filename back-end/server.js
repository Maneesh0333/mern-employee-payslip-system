const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./src/config/db");

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/dashboard", require("./src/routes/dashboardRoutes"));
app.use("/api/employees", require("./src/routes/employeeRoutes"));
app.use("/api/payslips", require("./src/routes/payslipRoutes"));

app.use((error, req, res, next) => {
  const statusCode = error.status || 500;

  const message =
    process.env.NODE_ENV === "production"
      ? "Something went wrong"
      : error.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
  });
});

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
