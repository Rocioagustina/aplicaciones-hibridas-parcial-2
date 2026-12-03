import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { obtenerBanda, crearBanda, actualizarBanda } from '../service/api.js'
import { GENRES } from '../constants.js'


function BandForm(){
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navigate = useNavigate();

    const [ band, setBand ] = useState({ name: '', genre: '', country: '' });
    const [ error, setError ] = useState('');
    const [ guardando, setGuardando ] = useState(false);


    useEffect( () => {
        if( !esEdicion ) return;
        obtenerBanda(id)
            .then( data => setBand({ name: data.name, genre: data.genre, country: data.country }) )
            .catch( error => setError(error.message) );
    }, [id]);

    function handleChange(event){
        const { name, value } = event.target;
        setBand({ ...band, [name]: value });
    }

    function validar(){
        if( band.name.trim().length < 2){
            return 'El nombre debe tener al menos 2 caracteres';
        }
        if( !GENRES.includes(band.genre) ){
            return 'Elegí un género';
        }
        if( !band.country.trim() ){
            return 'El país es obligatorio';
        }
        return '';
    }

    async function handleSubmit(event){
        event.preventDefault();
        setError('');

        const errorValidacion = validar();
        if( errorValidacion ){
            setError(errorValidacion);
            return;
        }

        setGuardando(true);
        try {
            if( esEdicion ){
                await actualizarBanda(id, band);
                navigate('/bandas');
            } else {
                await crearBanda(band);
                navigate('/bandas');
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setGuardando(false);
        }
    }

    return (
        <section className="form-page">
            <h1>{ esEdicion ? 'Editar banda' : 'Nueva banda' }</h1>

            <form onSubmit={ handleSubmit } className="form" noValidate>
                <label htmlFor="name">Nombre</label>
                <input id="name" name="name" value={ band.name } onChange={ handleChange } />

                <label htmlFor="genre">Género</label>
                <select id="genre" name="genre" value={ band.genre } onChange={ handleChange }>
                    <option value="">Elegí un género</option>
                    { GENRES.map( genre => <option key={genre} value={genre}>{ genre }</option> ) }
                </select>

                <label htmlFor="country">País</label>
                <input id="country" name="country" value={ band.country } onChange={ handleChange } />

                <button className="btn" type="submit" disabled={ guardando }>
                    { guardando ? 'Guardando...' : 'Guardar' }
                </button>
            </form>

            { error && <p className="error">{ error }</p> }
        </section>
    )
}

export default BandForm;
