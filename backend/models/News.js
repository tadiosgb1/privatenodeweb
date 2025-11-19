
module.exports = (sequelize, Sequelize) => {
  const News = sequelize.define("News", {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: Sequelize.STRING },
    content: { type: Sequelize.STRING },
    author: { type: Sequelize.STRING },
    date: { type: Sequelize.DATE },
    category_id: { type: Sequelize.INTEGER },
    image: { type: Sequelize.STRING }
  }, {
    tableName: "news"
  });

  return News;
};
