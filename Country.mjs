import { DataTypes } from "sequelize";
import sequelize from "../config/db.mjs";

const Country = sequelize.define(
  "Country",
  {
    country_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    country_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    iso3: DataTypes.STRING,

    numeric_code: DataTypes.STRING,

    iso2: DataTypes.STRING,

    phonecode: DataTypes.STRING,

    capital: DataTypes.STRING,

    currency: DataTypes.STRING,

    currency_name: DataTypes.STRING,

    currency_symbol: DataTypes.STRING,

    tld: DataTypes.STRING,

    native: DataTypes.STRING,

    region: DataTypes.STRING,

    subregion: DataTypes.STRING,

    timezones: DataTypes.TEXT,

    translations: DataTypes.TEXT,

    latitude: DataTypes.DECIMAL,

    longitude: DataTypes.DECIMAL,

    emoji: DataTypes.STRING,

    emojiU: DataTypes.STRING,

    flag: DataTypes.INTEGER,

    wikiDataId: DataTypes.STRING,

    country_status: DataTypes.INTEGER,
  },
  {
    tableName: "master_country",

    timestamps: true,

    createdAt: "created_at",

    updatedAt: "updated_at",

    indexes: [
      {
        fields: ["country_name"],
      },
      {
        fields: ["iso2"],
      },
      {
        fields: ["phonecode"],
      },
    ],
  }
);

export default Country;