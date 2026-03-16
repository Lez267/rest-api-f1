'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CampeonatoConstructores extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  CampeonatoConstructores.belongsTo(models.Equipo, { foreignKey: 'equipoId' });
  CampeonatoConstructores.belongsTo(models.Temporada, { foreignKey: 'temporadaId' });
}
    }
  };
  CampeonatoConstructores.init({
    temporadaId: DataTypes.INTEGER,
    equipoId: DataTypes.INTEGER,
    posicion_final: DataTypes.INTEGER,
    puntos: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'CampeonatoConstructores',
  });
  return CampeonatoConstructores;
};
