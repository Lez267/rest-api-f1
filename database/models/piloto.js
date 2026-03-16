'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Piloto extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  Piloto.hasMany(models.PilotoTemporada, { foreignKey: 'pilotoId' });
  Piloto.hasMany(models.CampeonatoPilotos, { foreignKey: 'pilotoId' });
}
    }
  };
  Piloto.init({
    nombre: DataTypes.STRING,
    nacionalidad: DataTypes.STRING,
    numero: DataTypes.INTEGER,
    campeonatos: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Piloto',
  });
  return Piloto;
};
