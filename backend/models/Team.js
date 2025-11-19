
module.exports = (sequelize, Sequelize) => {
  const Team = sequelize.define("Team", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING },
    designation: { type: Sequelize.STRING },
    photo: { type: Sequelize.STRING }
  }, {
    tableName: "teams"
  });

  return Team;
};
