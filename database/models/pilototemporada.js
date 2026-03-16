'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PilotoTemporada extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  PilotoTemporada.belongsTo(models.Piloto, { foreignKey: 'pilotoId' });
  PilotoTemporada.belongsTo(models.EquipoTemporada, { foreignKey: 'equipoTemporadaId' });
  PilotoTemporada.hasMany(models.Resultado, { foreignKey: 'pilotoTemporadaId' });
}
    }
  };
  PilotoTemporada.init({
    pilotoId: DataTypes.INTEGER,
    equipoTemporadaId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'PilotoTemporada',
  });
  return PilotoTemporada;
};
