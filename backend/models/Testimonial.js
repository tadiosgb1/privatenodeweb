
module.exports = (sequelize, Sequelize) => {
  const Testimonial = sequelize.define("Testimonial", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING },
    designation: { type: Sequelize.STRING },
    message: { type: Sequelize.STRING },
    photo: { type: Sequelize.STRING }
  }, {
    tableName: "testimonials"
  });

  return Testimonial;
};
