import { DataTypes } from "sequelize";
import sequelize from "../config/db.mjs";

const State = sequelize.define(
  "State",
  {
    state_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    state_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    state_country_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    country_code: DataTypes.STRING,

    fips_code: DataTypes.STRING,

    iso2: DataTypes.STRING,

    type: DataTypes.STRING,

    latitude: DataTypes.DECIMAL,

    longitude: DataTypes.DECIMAL,

    flag: DataTypes.INTEGER,

    wikiDataId: DataTypes.STRING,
  },
  {
    tableName: "master_state",

    timestamps: true,

    createdAt: "created_at",

    updatedAt: "updated_at",

    indexes: [
      {
        fields: ["state_country_id"],
      },
      {
        fields: ["state_name"],
      },
    ],
  }
);

export default State;