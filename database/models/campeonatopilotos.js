'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CampeonatoPilotos extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  CampeonatoPilotos.belongsTo(models.Piloto, { foreignKey: 'pilotoId' });
  CampeonatoPilotos.belongsTo(models.Temporada, { foreignKey: 'temporadaId' });
}
    }
  };
  CampeonatoPilotos.init({
    temporadaId: DataTypes.INTEGER,
    pilotoId: DataTypes.INTEGER,
    posicion_final: DataTypes.INTEGER,
    puntos: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'CampeonatoPilotos',
  });
  return CampeonatoPilotos;
};
