
module.exports = (sequelize, Sequelize) => {
  const Event = sequelize.define("Event", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: Sequelize.STRING },
    description: { type: Sequelize.STRING },
    date: { type: Sequelize.DATE },
    location: { type: Sequelize.STRING },
    category_id: { type: Sequelize.INTEGER },
    image: { type: Sequelize.STRING }
  }, {
    tableName: "events"
  });

  return Event;
};
