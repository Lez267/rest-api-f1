'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Temporada extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  Temporada.hasMany(models.Carrera, { foreignKey: 'temporadaId' });
  Temporada.hasMany(models.EquipoTemporada, { foreignKey: 'temporadaId' });
  Temporada.hasMany(models.CampeonatoPilotos, { foreignKey: 'temporadaId' });
  Temporada.hasMany(models.CampeonatoConstructores, { foreignKey: 'temporadaId' });
}
    }
  };
  Temporada.init({
    anio: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Temporada',
  });
  return Temporada;
};
