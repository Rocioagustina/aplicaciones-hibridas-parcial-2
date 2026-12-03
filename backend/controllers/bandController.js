import * as bandService from "../services/bandService.js";

class BandController {
  async getAll(req, res) {
    try {
      const { name, genre, country } = req.query;
      const filter = {};

      if (name) {
        filter.name = name;
      }

      if (genre) {
        filter.genre = genre;
      }

      if (country) {
        filter.country = country;
      }

      const bands = await bandService.getAll(filter);

      res.json({
        message: "success",
        data: bands,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al obtener las bandas",
      });
    }
  }

  async getById(req, res) {
    try {
      const id = req.params.id;

      const band = await bandService.getById(id);

      if (!band) {
        return res.status(404).json({
          message: "Banda no encontrada",
          data: {},
        });
      }

      res.json({
        message: "success",
        data: band,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Error al obtener la banda",
      });
    }
  }

  async create(req, res) {
    try {
      const { name, genre, country } = req.body;

      const band = await bandService.create({
        name,
        genre,
        country,
      });

      res.status(201).json({
        message: "success",
        data: band,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }

  async update(req, res) {
    try {
      const id = req.params.id;
      const { name, genre, country } = req.body;

      if (!name || !genre || !country) {
        return res.status(403).send("Faltan parametros obligatorios");
      }

      const band = await bandService.update(id, {
        name,
        genre,
        country,
      });

      if (!band) {
        return res.status(404).json({
          message: "Banda no encontrada",
        });
      }

      res.json({
        message: "success",
        data: band,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Error al actualizar la banda",
      });
    }
  }

  async getConcertsByBand(req, res) {
    try {
      const id = req.params.id;
      const city = req.query.city;
      const filter = { band: id };

      if (city) {
        filter.city = city;
      }

      const concerts = await bandService.getConcerts(filter);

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

  async delete(req, res) {
    try {
      const id = req.params.id;

      const concerts = await bandService.getConcerts({ band: id });

      if (concerts.length > 0) {
        return res.status(400).json({
          message: "No es posible eliminar una banda con conciertos",
        });
      }

      const bands = await bandService.deleteBand(id);

      if (!bands) {
        return res.status(404).json({
          message: "Banda no encontrada",
        });
      }

      res.json({
        message: "success",
      });
    } catch (error) {
      res.status(500).json({
        message: "Error al eliminar la banda",
      });
    }
  }
}

export default BandController;
