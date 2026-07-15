import { Router } from "express";
import { createTicket, deleteTicket, listTickets, ticketDetails, updateTicket } from "../controllers/ticketController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listTickets).post(createTicket);
router.route("/:id").get(ticketDetails).patch(updateTicket).delete(authorize("admin", "manager"), deleteTicket);
export default router;
