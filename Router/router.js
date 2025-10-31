import express from "express";
import { addEmployee, deleteEmployee, getallEmployee, updateEmployee } from "../Controller.js/EmployeeController.js";

const router = express.Router();


// ****EMPLOYEE*****
router.post("/addEmployee", addEmployee);
router.get("/getallEmployee", getallEmployee);
router.patch("/updateEmployee", updateEmployee);
router.patch("/deleteEmployee", deleteEmployee);


export default router;