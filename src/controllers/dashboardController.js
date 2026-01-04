const Cloth = require("../models/Cloth");

exports.dashboardData = async (req, res) => {
  const listed = await Cloth.find({ listedBy: req.user._id });
  const rented = await Cloth.find({ rentedBy: req.user._id });
  const available = await Cloth.find({ availabilityStatus: "Available" });
  const rentedAll = await Cloth.find({ availabilityStatus: "Rented" });

  res.json({
    listedByMe: listed,
    rentedByMe: rented,
    availableClothes: available,
    rentedClothes: rentedAll,
  });
};
