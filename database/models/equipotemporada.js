'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class EquipoTemporada extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  EquipoTemporada.belongsTo(models.Equipo, { foreignKey: 'equipoId' });
  EquipoTemporada.belongsTo(models.Temporada, { foreignKey: 'temporadaId' });
  EquipoTemporada.hasMany(models.PilotoTemporada, { foreignKey: 'equipoTemporadaId' });
}
    }
  };
  EquipoTemporada.init({
    equipoId: DataTypes.INTEGER,
    temporadaId: DataTypes.INTEGER,
    nombre_equipo: DataTypes.STRING,
    jefe_equipo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'EquipoTemporada',
  });
  return EquipoTemporada;
};
