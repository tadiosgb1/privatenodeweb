
module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define("User", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    first_name: { type: Sequelize.STRING },
    middle_name: { type: Sequelize.STRING },
    last_name: { type: Sequelize.STRING },
    email: { type: Sequelize.STRING },
    phone: { type: Sequelize.STRING },
    role_id: { type: Sequelize.INTEGER }
  }, {
    tableName: "users"
  });

  return User;
};
