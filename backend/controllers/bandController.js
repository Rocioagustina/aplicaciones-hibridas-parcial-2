import Band from "../models/Bands.js";
import Concert from "../models/Concerts.js";  

class BandController {
    async getAll( req, res ) {
        try {
            const { name, genre, country } = req.query;
            const filter = {};

            if( name ){
                filter.name = name;
            }
            if( genre ){
                filter.genre = genre;
            }
            if( country ){
                filter.country = country;
            }

            const bands = await Band.find(filter)
                                            .sort( { name: 1 } );

            res.json({
                message: 'success',
                data: bands
            })

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Error al obtener las bandas'
            })
        }
    }
    async getById( req, res ) {
        try {
            const id = req.params.id;

            const band = await Band.findById(id);

            if( !band){
                return res.status(404).json({
                    message: 'Banda no encontrada',
                    data: {}
                })
            }
            res.json({
                message: 'success',
                data: band
            })

        } catch (error) {
            console.log(error)
            res.status(500).json({
                message: 'Error al obtener la banda'
            })
        }
    }
    async create(req, res) {
        try {
            const { name, genre, country } = req.body;
            const band = await Band.create({
                name, genre, country
            })

            res.status(201).json({
                message: 'success',
                data: band
            })

        } catch (error) {
            res.status(500).json({
                message: error.message
            })
        }
    }
    async update(req, res) {
        try {
            const id = req.params.id;
            const { name, genre, country } = req.body;

            if( !name || !genre || !country ){
                return res.status(403).send('Faltan parametros obligatorios');
            }

            const band = await Band.findByIdAndUpdate(
                id,
                { name, genre, country },
                { returnDocument: 'after', runValidators: true }
            )

            if( !band){
                return res.status(404).json({
                    message: 'Banda no encontrada'
                })
            }

            res.json({
                message:'success',
                data: band
            })
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Error al actualizar la banda'
            })
        }
    }
    async getConcertsByBand(req, res) {
        try {
            const id = req.params.id;
            const city = req.query.city;
            const filter = { band: id };

            if( city ){
                filter.city = city;
            }

            const concerts = await Concert
                                    .find(filter)
                                    .sort( { date: 1 } )   
                                    .populate('band');

            res.json({
                message: 'success',
                data: concerts
            })
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Error al obtener los conciertos'
            })
        }
    }
    async delete(req, res) {
        try {
            const id = req.params.id;
            const concerts = await Concert.find({ band: id });
            if( concerts.length > 0){
                return res.status(400).json({
                    message: 'No es posible eliminar una banda con conciertos'
                })
            }

            const bands = await Band.findByIdAndDelete(id);

            if( !bands){
                return res.status(404).json({
                    message: 'Banda no encontrada'
                })
            }

            res.json({
                message:'success'
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al eliminar la banda'
            })
        }
    }
}

export default BandController