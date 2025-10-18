const express = require("express");
const router = express.Router();

const { Enrollment } = require("../models");

router.post("/new", async (req, res) => {
  try {
    const student = req.body;
    await Student.create(student);
    res.status(200).send({ Message: "Successfully Created." });
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error occured adding new enrollment.", error });
  }
});

router.get("/", async (req, res) => {
  try {
    const ListOfEnrollment = await Student.findAll();
    res.status(200).json(ListOfEnrollment);
  } catch (error) {
    res.status(500).send({
      Message: "An error occured while retrieving enrollment data.",
      error,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { enrollmet_date, status } = req.body;
    const updateEnrollment = await Enrollment.update(
      {
        enrollmet_date: enrollmet_date,
        status: status,
      },
      { where: { id: id } }
    );
    res
      .status(200)
      .send({ Message: "Successfully Updated.", data: updateEnrollment });
  } catch (error) {
    res.status(500).send({
      Message: "An error occured when updating enrollment record.",
      error,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleteEnrollment = await Enrollment.destroy({
      where: { id: id },
    });
    res
      .status(200)
      .send({ Message: "Successfully Deleted.", data: deleteEnrollment });
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An occured while deleting enrollment data.", error });
  }
});

module.exports = router;