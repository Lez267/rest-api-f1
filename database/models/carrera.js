'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Carrera extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
  Carrera.belongsTo(models.Temporada, { foreignKey: 'temporadaId' });
  Carrera.hasMany(models.Resultado, { foreignKey: 'carreraId' });
}
    }
  };
  Carrera.init({
    temporadaId: DataTypes.INTEGER,
    nombre_gp: DataTypes.STRING,
    pais: DataTypes.STRING,
    fecha: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Carrera',
  });
  return Carrera;
};
