
import express from "express";

import {getPolicies, addPolicy, updatePolicy,deletePolicy,} from "../controller/policyController.js";

const router = express.Router();

router.get("/", getPolicies);
router.post("/", addPolicy);
router.put("/:id", updatePolicy);
router.delete("/:id", deletePolicy);

export default router;

