'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Resultado extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  Resultado.belongsTo(models.Carrera, { foreignKey: 'carreraId' });
  Resultado.belongsTo(models.PilotoTemporada, { foreignKey: 'pilotoTemporadaId' });
}
    }
  };
  Resultado.init({
    carreraId: DataTypes.INTEGER,
    pilotoTemporadaId: DataTypes.INTEGER,
    posicion: DataTypes.INTEGER,
    estado: DataTypes.STRING,
    puntos: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Resultado',
  });
  return Resultado;
};
