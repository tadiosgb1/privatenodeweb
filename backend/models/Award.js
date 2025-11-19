
module.exports = (sequelize, Sequelize) => {
  const Award = sequelize.define("Award", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: Sequelize.STRING },
    description: { type: Sequelize.STRING },
    year: { type: Sequelize.INTEGER },
    image: { type: Sequelize.STRING }
  }, {
    tableName: "awards"
  });

  return Award;
};
