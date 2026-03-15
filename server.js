const express = require("express");
const cors = require("cors");
const client = require("prom-client");

const app = express();
const register = new client.Registry();

client.collectDefaultMetrics({ register });

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

let classroomLocation = {
  latitude: null,
  longitude: null
};

app.post("/location", (req, res) => {

  classroomLocation.latitude = req.body.latitude;
  classroomLocation.longitude = req.body.longitude;

  res.json({
    message: "Location received",
    data: classroomLocation
  });

});

app.get("/location", (req, res) => {

  res.json(classroomLocation);

});

app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    res.status(500).end(err.message);
  }
});

app.listen(3000, () => {

  console.log("GPS microservice running on port 3000");

});
