const express = require("express");

const app = express();

app.use(express.json());

require("dotenv").config();

const cors = require("cors");
app.use(cors());


const PORT = process.env.PORT;
const connectDb = require("./config/connectDb");

const userRoute = require("./routes/userRoute");
const categoryRoute = require("./routes/categoryRoute");
const jobRoute = require("./routes/jobRoute");


app.use("/api/user", userRoute);
app.use("/api/category", categoryRoute);
app.use("/api/job", jobRoute);

app.listen(PORT, ()=> {
    console.log(`Server started on ${PORT}`);
    connectDb();
})
