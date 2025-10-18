const express = require("express");
const app = express();
const port = 3005;
const db = require("./models");
const courseRouter = require("./routes/course");
const enrollmentRouter = require("./routes/enrollment");
const studentRouter = require("./routes/student");

app.use(express.json());

app.use("/api/course", courseRouter);
app.use("/api/enrollment", enrollmentRouter);
app.use("/api/studentRouter", studentRouter);

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Server running at http://localhost:${port}`)
  );
});