const express = require("express");
const router = express.Router();
const { jwtAuthmiddleware } = require("../jwt");
const Ticket = require("../models/ticket");
const User = require("../models/user");

const checkUserRole = async (userID) => {
  try {
    const user = await User.findById(userID);
    if (user && user.role === "user") {
      return true;
    }
  } catch (err) {
    return false;
  }
};

router.post("/", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkUserRole(req.user.id)))
      return res.status(403).json({ message: "only user can create a ticket" });

    const { description, title, priority } = req.body;

    if (!description || !title || !priority) {
      return res.status(400).json({ error: "All Fields are required" });
    }

    const newTicket = new Ticket({
      description,
      priority,
      title,
      status: "Open",
      createdBy: req.user.id,
    });

    const response = await newTicket.save();
    console.log("data saved");

    res.status(200).json({ response: response });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/my-ticket", jwtAuthmiddleware, async (req, res) => {
  try {
        if (!(await checkUserRole(req.user.id)))
      return res.status(403).json({ message: "only user can access there  ticket" });

    const Myticket = await Ticket.find({ createdBy: req.user.id });

    if (!Myticket) {
       return res.status(403).json({ message: "no ticket found" });
    }
    return res.status(200).json(Myticket);

  } catch (err) {
    console.error(err);
   return res.status(500).json({ error: "Internal Service Error" });
  }
});

router.get("/my-ticket/:id", jwtAuthmiddleware, async (req, res) => {
  try {
        if (!(await checkUserRole(req.user.id)))
      return res.status(403).json({ message: "only user can access there  ticket" });


      const ticketID = req.params.id;   
    const ticket = await Ticket.findOne({_id :ticketID, createdBy: req.user.id });

    if (!ticket) {
       return res.status(403).json({ message: "Ticket Not Found" });
    }
    return res.status(200).json(ticket);

  } catch (err) {
    console.error(err);
   return res.status(500).json({ error: "Internal Service Error" });
  }
});

router.patch("/my-ticket/:id", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkUserRole(req.user.id)))
      return res
        .status(403)
        .json({ message: "only login  user can edit there own ticket " });


    const ticketID = req.params.id;
    const Myticket = await Ticket.findOne({ _id :ticketID , createdBy: req.user.id, status:"Open" });
    if (!Myticket) {
     return res.status(404).json({ message: "Ticket not found or cannot be edited" });
    }

    const {title,description,priority} = req.body;
    const updatedTicketData = {title,description,priority}

    const response = await Ticket.findByIdAndUpdate(Myticket._id,  updatedTicketData, {
        new: true,
        runValidators: true,
      },
    );

    if (!response) {
       return res.status(403).json({ message: "Ticket not found or you are not authorized to edit it" });
    }
    console.log(' data updated');

     return res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Service Error" });
  }
});

router.delete("/my-ticket/:id", jwtAuthmiddleware, async (req, res) => {
  try {
    if (!(await checkUserRole(req.user.id)))
      return res
        .status(403)
        .json({ message: "only login  user can delete there own ticket " });


    const ticketID = req.params.id;
    const Myticket = await Ticket.findOneAndDelete({ _id :ticketID , createdBy: req.user.id,status: "Open" });

    if (!Myticket) {
       return res.status(403).json({ message: "no ticket found" });
    }


    console.log(' data delete');
    res.status(200).json({message: "ticket deleted successfully"});

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Service Error" });
  }
});
module.exports = router;
