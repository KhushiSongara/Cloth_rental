const express = require("express");
const {
  createCloth,
  getAllClothes,
  getClothById,
  updateCloth,
  deleteCloth,
  rentCloth,
} = require("../controllers/clothController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createCloth);
router.get("/", getAllClothes);
router.get("/:id", getClothById);
router.put("/:id", protect, updateCloth);
router.delete("/:id", protect, deleteCloth);
router.put("/rent/:id", protect, rentCloth);

module.exports = router;
