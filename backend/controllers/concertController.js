import Concert from "../models/Concerts.js";
import Band from "../models/Bands.js";

class ConcertController {
  async getAll(req, res) {
    try {
      const { city, band, name } = req.query;
      const filter = {};

      if (city) {
        filter.city = city;
      }

      if (band) {
        filter.band = band;
      }

      if (name) {
        filter.name = name;
      }

      const concerts = await Concert.find(filter).populate("band");

      res.json({
        message: "success",
        data: concerts,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al obtener los conciertos",
      });
    }
  }

  async getById(req, res) {
    try {
      const id = req.params.id;
      const concert = await Concert.findById(id).populate("band");

      if (!concert) {
        return res.status(404).json({
          message: "Concierto no encontrado",
        });
      }

      res.json({
        message: "success",
        data: concert,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al obtener el concierto",
      });
    }
  }

  async create(req, res) {
    try {
      const { name, date, city, venue, price, band } = req.body;

      if (!name || !date || !city || !venue || !band) {
        return res.status(400).send("Faltan parametros obligatorios");
      }

      const bandExists = await Band.findById(band);

      if (!bandExists) {
        return res.status(404).json({
          message: "La banda no existe",
        });
      }

      const concert = await Concert.create({
        name,
        date,
        city,
        venue,
        price,
        band,
      });

      res.status(201).json({
        message: "success",
        data: concert,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al crear el concierto",
      });
    }
  }

  async update(req, res) {
    try {
      const id = req.params.id;
      const { name, date, city, venue, price, band } = req.body;

      if (!name || !date || !city || !venue || !band) {
        return res.status(400).send("Faltan parametros obligatorios");
      }

      const bandExists = await Band.findById(band);

      if (!bandExists) {
        return res.status(404).json({
          message: "La banda no existe",
        });
      }

      const concert = await Concert.findByIdAndUpdate(
        id,
        { name, date, city, venue, price, band },
        { new: true, runValidators: true },
      );

      if (!concert) {
        return res.status(404).json({
          message: "Concierto no encontrado",
        });
      }

      res.json({
        message: "success",
        data: concert,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al actualizar el concierto",
      });
    }
  }

  async delete(req, res) {
    try {
      const id = req.params.id;
      const concert = await Concert.findByIdAndDelete(id);

      if (!concert) {
        return res.status(404).json({
          message: "Concierto no encontrado",
        });
      }

      res.json({
        message: "success",
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al eliminar el concierto",
      });
    }
  }
}

export default ConcertController;
