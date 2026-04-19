const getCurrentRentalFilter = (extraFilter = {}) => {
  const now = new Date();

  return {
    ...extraFilter,
    start_date: { $lte: now },
    end_date: { $gte: now }
  };
};

const sanitizeRentalForPlace = (rental) => {
  const rentalJson = typeof rental.toJSON === "function" ? rental.toJSON() : rental;

  return {
    id: rentalJson.id || rentalJson._id?.toString(),
    place_id: rentalJson.place_id,
    start_date: rentalJson.start_date,
    end_date: rentalJson.end_date,
    createdAt: rentalJson.createdAt,
    updatedAt: rentalJson.updatedAt
  };
};

module.exports = {
  getCurrentRentalFilter,
  sanitizeRentalForPlace
};
