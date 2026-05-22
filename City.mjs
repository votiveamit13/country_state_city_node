import { DataTypes } from "sequelize";
import sequelize from "../config/db.mjs";

const City = sequelize.define(
  "City",
  {
    city_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    city_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    city_state_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    state_code: DataTypes.STRING,

    country_id: DataTypes.INTEGER,

    country_code: DataTypes.STRING,

    latitude: DataTypes.DECIMAL,

    longitude: DataTypes.DECIMAL,

    flag: DataTypes.INTEGER,

    wikiDataId: DataTypes.STRING,

    city_status: DataTypes.INTEGER,
  },
  {
    tableName: "master_city",

    timestamps: true,

    createdAt: "created_at",

    updatedAt: "updated_at",

    indexes: [
      {
        fields: ["city_state_id"],
      },
      {
        fields: ["city_name"],
      },
    ],
  }
);

export default City;