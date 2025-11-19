
module.exports = (sequelize, Sequelize) => {
  const Gallery = sequelize.define("Gallery", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: Sequelize.STRING },
    description: { type: Sequelize.STRING },
    image: { type: Sequelize.STRING }
  }, {
    tableName: "galleries"
  });

  return Gallery;
};
