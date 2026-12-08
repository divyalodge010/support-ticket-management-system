const express = require("express");
const { jwtAuthmiddleware } = require("../jwt");
const Ticket = require("../models/ticket");
const router = express.Router();
const User = require("../models/user");

const checkAdminRole = async (userID) => {
  try {
    const user = await User.findById(userID);
    if (user && user.role === "admin") {
      return true;
    }
  } catch (err) {
    return false;
  }
};

router.get("/all-tickets", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id)))
      return res
        .status(403)
        .json({ message: "only admin can access a ticket" });

    const Alltickets = await Ticket.find();

    if (!Alltickets) {
      res.status(403).json({ message: "no ticket found" });
    }
    res.status(200).json(Alltickets);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.patch("/all-tickets/:id/status", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id)))
      return res.status(403).json({ message: "Admin access required" });

    const { status } = req.body;
    const allowed = ["Open", "In Progress", "Resolved"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true,
        runValidators: true
       },
    );

    if (!updatedTicket)
      return res.status(404).json({ error: "Ticket not found" });

    res.status(200).json(updatedTicket);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id)))
      return res.status(403).json({ message: "Admin access required" });

    const { status, priority, search } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }
    if (priority) {
      filter.priority = priority;
    }

    if (search) {
      const regex = new RegExp(search, "i");
      filter.title = regex;
    }

    const tickets = await Ticket.find(filter);
    res.status(200).json(tickets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
module.exports = router;
