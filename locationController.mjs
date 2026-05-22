import {
  Country,
  State,
  City,
} from "../models/index.mjs";

export const getCountries =
  async (req, res) => {

    try {

      const countries =
        await Country.findAll({

          where: {
            country_status: 1,
          },

          order: [
            ["country_name", "ASC"]
          ],

          attributes: [
            "country_id",
            "country_name",
            "iso2",
            "phonecode",
            "currency",
            "currency_name",
            "currency_symbol",
            "timezones"
          ]

        });

      res.json({
        success: true,
        countries,
      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        msg: "Failed to fetch countries",
      });

    }

  };

export const getStatesByCountry =
  async (req, res) => {

    try {

      const { country_id } =
        req.params;

      const states =
        await State.findAll({

          where: {
            state_country_id:
              country_id,
          },

          order: [
            ["state_name", "ASC"]
          ],

          attributes: [
            "state_id",
            "state_name",
            "state_country_id"
          ]

        });

      res.json({
        success: true,
        states,
      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        msg: "Failed to fetch states",
      });

    }

  };

export const getCitiesByState =
  async (req, res) => {

    try {

      const { state_id } =
        req.params;

      const cities =
        await City.findAll({

          where: {
            city_state_id:
              state_id,

            city_status: 1,
          },

          order: [
            ["city_name", "ASC"]
          ],

          attributes: [
            "city_id",
            "city_name",
            "city_state_id"
          ]

        });

      res.json({
        success: true,
        cities,
      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({
        success: false,
        msg: "Failed to fetch cities",
      });

    }

  };