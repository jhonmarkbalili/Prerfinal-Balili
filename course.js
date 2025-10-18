const express = require("express");
const router = express.Router();

const { Course } = require("../models");

router.post("/new", async (req, res) => {
  try {
    const course = req.body;
    await Course.create(course);
    res.status(200).send({ Message: "Successfully Created." });
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error occured adding new course .", error });
  }
});

router.get("/", async (req, res) => {
  try {
    const ListOfCourse = await Course.findAll();
    res.status(200).json(ListOfCourse);
  } catch (error) {
    res.status(500).send({
      Message: "An error occured while retrieving course data.",
      error,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, units } = req.body;
    const updateCourse = await Course.update(
      {
        title: title,
        description: description,
        units: units,
      },
      { where: { id: id } }
    );
    res
      .status(200)
      .send({ Message: "Successfully Updated.", data: updateCourse });
  } catch (error) {
    res.status(500).send({
      Message: "An error occured when updating course record.",
      error,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Course.destroy({
      where: { id: id },
    });
    res.status(200).send({ Message: "Successfully Deleted.", deleted });
  } catch (error) {
    res.status(500).send({
      Message: "An occured while deleting student data.",
      error: error.message,
    });
  }
});

module.exports = router;