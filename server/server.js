const express = require("express");

const app = express();

const PORT = 5000;

const testRoutes = require("./routes/testRoutes");

app.use(express.json());

app.use("/api/test", testRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});