
//fetchMovies 
//fetchMovieDetails
//useFetch(fetchMovies)

import { useEffect, useState } from "react";

//we pass the fn to it 
//this is 100% a custom hook.   

// A custom hook is literally:
// A normal function
// Whose name starts with use
// And inside it, you call other React hooks (useState, useEffect, etc.)



const useFetch =<T> (fetchFunction:()=>Promise<T>,autoFetch=true)=>{

    const [data,setData] = useState<T|null>(null);
    const [loading,setLoading] = useState<boolean>(false);
    const [error,setError] = useState<Error|null>(null);

    const fetchData = async (onSuccess?: (data: T) => void | Promise<void>)=>{
        try {
            setLoading(true);
            setError(null);
            setData(null);
            const result = await fetchFunction();
            setData(result);
              if (onSuccess) {
              await onSuccess(result);
            }
        } catch (error) {
            console.log('error occcured while fetching api',error);
            setError(error instanceof Error? error : new Error(String(error)));
        }
        finally{
            setLoading(false);
        }
}



    const reset = ()=>{
        setData(null);
        setError(null);
        setLoading(false);
    }

    useEffect(()=>{
        if(autoFetch){
            fetchData();
        }
    },[autoFetch]);

    return {
        data,setData,
        loading,error,
        refetchFn:fetchData,
        reset
      };
}

export default useFetch;