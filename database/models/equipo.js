'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Equipo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  Equipo.hasMany(models.EquipoTemporada, { foreignKey: 'equipoId' });
  Equipo.hasMany(models.CampeonatoConstructores, { foreignKey: 'equipoId' });
}
    }
  };
  Equipo.init({
    nombre_base: DataTypes.STRING,
    pais: DataTypes.STRING,
    campeonatos: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Equipo',
  });
  return Equipo;
};
