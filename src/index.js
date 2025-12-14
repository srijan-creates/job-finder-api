const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDb = require("./config/connectDb");

const userRoute = require("./routes/userRoute");
const categoryRoute = require("./routes/categoryRoute");
const jobRoute = require("./routes/jobRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/user", userRoute);
app.use("/api/category", categoryRoute);
app.use("/api/job", jobRoute);

app.get("/", (req, res) => {
  res.send(`
    <h1>JOB FINDER API</h1>
    <h2>For registration: /api/user/register</h2>
    <h2>For verification: /api/user/verify/:token</h2>
    <h2>For forgot-password: /api/user/forgot-password/</h2>
    <h2>For reset-password: /api/user/reset-password/:token</h2>
    <h2>For login: /api/user/login</h2>
    <h2>For jobs: /api/job</h2>
    <h2>For category: /api/category</h2>
  `);
});

const PORT = process.env.PORT || 5000;

connectDb().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => console.error("DB connection failed:", err.message));
