import { Router } from "express";
import { 
    registerPatient, 
    getAllPatients, 
    getPatientById, 
    updatePatient, 
    deletePatient,
    searchPatients
} from "../controllers/patient.controller.js";

const router = Router();

// Routes will be finalized in Phase 4
// Search needs to be above /:id to prevent "search" being treated as an id
router.route("/").post(registerPatient).get(getAllPatients);
router.route("/search").get(searchPatients);
router.route("/:id").get(getPatientById).put(updatePatient).delete(deletePatient);

export default router;
