

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY:process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    LANGUAGE: 'en-US',
    REGION: 'US',
    headers:{
        accept:'application/json',
        Authorization:`Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

//DISCOVER/MOVIE 


export const FETCH__MOVIE_BY_SEARCH_API = async(query?:string)=>{
    const endPoint = `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query ?? "")}`;
    // const endPoint = '/discover/movie?sort_by=popularity.desc';
    const response = await fetch(endPoint,{
        method:'GET',
        headers:TMDB_CONFIG.headers
    });
    if(!response.ok){
  //@ts-ignore       
    throw new Error('Failed to fetch movies',response.statusText);
    }
    const data = await response.json();
    return data.results;
}
export const FETCH__MOVIE_BY_SEARCH_OR_POPULAR_API = async(query?:string)=>{
    const endPoint =
     query ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}` 
     :
      `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    // const endPoint = '/discover/movie?sort_by=popularity.desc';
    const response = await fetch(endPoint,{
        method:'GET',
        headers:TMDB_CONFIG.headers
    });
    if(!response.ok){
  //@ts-ignore       
    throw new Error('Failed to fetch movies',response.statusText);
    }
    const data = await response.json();
    return data.results;
}




export const FETCH_POPULAR_MOVIES_API  = async()=>{
    
    console.log('FETCH_POPULAR_MOVIES_API',process.env.EXPO_PUBLIC_MOVIE_API_KEY);

    const endPoint = `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;
    const response = await fetch(endPoint,{
        method:'GET',
        headers:TMDB_CONFIG.headers
    });
    if(!response.ok){
  //@ts-ignore       
    throw new Error('Failed to fetch movies',response.statusText);
    }
    const data = await response.json();
    return data.results;
}



export const FETCH_MOVIE_DETAILS_API = async (movieId:string)=>{
    try {
        const response = await fetch(`${TMDB_CONFIG?.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,{
            method:'GET',
            headers:TMDB_CONFIG.headers
        });
        if(!response.ok) throw new Error ('Failed to fetch movie details');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }

}