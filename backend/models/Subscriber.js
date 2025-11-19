
module.exports = (sequelize, Sequelize) => {
  const Subscriber = sequelize.define("Subscriber", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING },
    email: { type: Sequelize.STRING },
    phone: { type: Sequelize.STRING }
  }, {
    tableName: "subscribers"
  });

  return Subscriber;
};
