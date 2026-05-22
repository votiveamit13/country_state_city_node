import express from "express";

import {
  getCountries,
  getStatesByCountry,
  getCitiesByState,
} from "../controllers/locationController.mjs";

const router = express.Router();

router.get(
  "/countries",
  getCountries
);

router.get(
  "/states/:country_id",
  getStatesByCountry
);

router.get(
  "/cities/:state_id",
  getCitiesByState
);

export default router;