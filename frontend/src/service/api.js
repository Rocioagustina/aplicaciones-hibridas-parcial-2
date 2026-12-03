const API_URL = import.meta.env.VITE_API_URL;

export async function iniciarSesion(email, password){
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json().catch( () => null );

    if( !response.ok){
        throw new Error( data?.message || "No se pudo iniciar sesión");
    }
    return data;
}

export async function registrarUsuario(name, email, password){
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    });
    const data = await response.json().catch( () => null );

    if( !response.ok){
        throw new Error( data?.message || "No se pudo realizar el registro");
    }
    return data;
}

async function fetchPublico( endpoint ){
    const response = await fetch(`${API_URL}${endpoint}`);
    const data = await response.json().catch( () => null );

    if( !response.ok){
        throw new Error( data?.message || "Error del servidor");
    }
    return data;
}

export async function fetchPrivado( endpoint, options = {} ){
    const token = sessionStorage.getItem('token');
    if( !token){
        throw new Error("No existe una sesión activa");
    }

    const headers = new Headers( options.headers || {} );
    headers.set('Authorization', `Bearer ${token}`);
    headers.set('Content-Type', 'application/json');

    const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
    const data = await response.json().catch( () => null );

    if( response.status === 401){
        throw new Error("La sesión es inválida o expiró");
    }
    if( response.status === 403){
        throw new Error("Acceso no permitido");
    }
    if( !response.ok){
        throw new Error( data?.message || "Error del servidor");
    }
    return data;
}

export async function obtenerBandas( filtros = {} ){
    const { name = '', genre = '', country = '' } = filtros;
    const res = await fetchPublico(`/api/bands?name=${name}&genre=${genre}&country=${country}`);
    return res.data;
}

export async function obtenerBanda( id ){
    const res = await fetchPublico(`/api/bands/${id}`);
    return res.data;
}

export async function obtenerConciertosDeBanda( id ){
    const res = await fetchPublico(`/api/bands/${id}/concerts`);
    return res.data;
}

export async function crearBanda( banda ){
    return await fetchPrivado('/api/bands', {
        method: 'POST',
        body: JSON.stringify(banda)
    });
}

export async function actualizarBanda( id, banda ){
    return await fetchPrivado(`/api/bands/${id}`, {
        method: 'PUT',
        body: JSON.stringify(banda)
    });
}

export async function eliminarBanda( id ){
    return await fetchPrivado(`/api/bands/${id}`, { method: 'DELETE' });
}

export async function obtenerConciertos( filtros = {} ){
    const { city = '' } = filtros;
    const res = await fetchPublico(`/api/concerts?city=${city}`);
    return res.data;
}

export async function obtenerConcierto( id ){
    const res = await fetchPublico(`/api/concerts/${id}`);
    return res.data;
}

export async function crearConcierto( concierto ){
    return await fetchPrivado('/api/concerts', {
        method: 'POST',
        body: JSON.stringify(concierto)
    });
}

export async function actualizarConcierto( id, concierto ){
    return await fetchPrivado(`/api/concerts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(concierto)
    });
}

export async function eliminarConcierto( id ){
    return await fetchPrivado(`/api/concerts/${id}`, { method: 'DELETE' });
}