import { Router } from "express";
import { createCustomer, customerDetails, deleteCustomer, listCustomers, updateCustomer } from "../controllers/customerController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.route("/").get(listCustomers).post(createCustomer);
router.route("/:id").get(customerDetails).patch(updateCustomer).delete(authorize("admin", "manager"), deleteCustomer);
export default router;
