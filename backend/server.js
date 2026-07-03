const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/employeeDB")
  .then(() => console.log("mongoDB connected"))
  .catch((e) => console.log(e));

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,
});

const Employee = mongoose.model("Employee", employeeSchema);

app.get("/employees", async function (req, res) {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json(error);
  }
});

app.post("/employees", async function (req, res) {
  const { email } = req.body;
  const findEmail = await Employee.findOne({ email });
  if (findEmail) {
    return res.status(400).json({
      message: "email already exists",
    });
  }
  try {
    const employees = new Employee(req.body);
    await employees.save();
    res.json({
      message: "employee added successfully",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

app.delete("/employees/:id", async function (req, res) {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({
    message: "deleted employee",
  });
});
app.listen(5000, function () {
  console.log("server running on port 5000");
});
