import express from "express";
import * as moviesController from "../controllers/movies.controller.js";
import { asyncHandler } from "../utils/helpers.js";
import { authenticateAdmin } from "../middlewares/admin.middleware.js";
import { authenticateUser } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.get("/", asyncHandler(moviesController.getMovies));
router.get("/:id", asyncHandler(moviesController.getMovie));

router.post(
  "/",
  asyncHandler(authenticateUser),
  asyncHandler(authenticateAdmin),
  asyncHandler(moviesController.createMovie)
);

router.put(
  "/:id",
  asyncHandler(authenticateUser),
  asyncHandler(authenticateAdmin),
  asyncHandler(moviesController.updateMovie)
);

router.delete(
  "/:id",
  asyncHandler(authenticateUser),
  asyncHandler(authenticateAdmin),
  asyncHandler(moviesController.deleteMovie)
);

export default router;
