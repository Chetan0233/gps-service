const express = require("express");
const cors = require("cors");

const app = express();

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

app.listen(3000, () => {

  console.log("GPS microservice running on port 3000");

});