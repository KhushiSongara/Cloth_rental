const Cloth = require("../models/Cloth");

// Create cloth
exports.createCloth = async (req, res) => {
  const cloth = await Cloth.create({
    ...req.body,
    listedBy: req.user._id,
  });
  res.status(201).json(cloth);
};

// Get all available clothes
exports.getAllClothes = async (req, res) => {
  const clothes = await Cloth.find({ availabilityStatus: "Available" });
  res.json(clothes);
};

// Get cloth by ID
exports.getClothById = async (req, res) => {
  const cloth = await Cloth.findById(req.params.id);
  if (!cloth) return res.status(404).json({ message: "Cloth not found" });
  res.json(cloth);
};

// Update cloth (ownership check)
exports.updateCloth = async (req, res) => {
  const cloth = await Cloth.findById(req.params.id);

  if (!cloth) return res.status(404).json({ message: "Cloth not found" });
  if (cloth.listedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  Object.assign(cloth, req.body);
  await cloth.save();
  res.json(cloth);
};

// Delete cloth
exports.deleteCloth = async (req, res) => {
  const cloth = await Cloth.findById(req.params.id);

  if (!cloth) return res.status(404).json({ message: "Cloth not found" });
  if (cloth.listedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  await cloth.deleteOne();
  res.json({ message: "Cloth removed" });
};

// Rent cloth
exports.rentCloth = async (req, res) => {
  const cloth = await Cloth.findById(req.params.id);

  if (!cloth || cloth.availabilityStatus === "Rented") {
    return res.status(400).json({ message: "Cloth unavailable" });
  }

  cloth.availabilityStatus = "Rented";
  cloth.rentedBy = req.user._id;
  await cloth.save();

  res.json({ message: "Cloth rented successfully" });
};
