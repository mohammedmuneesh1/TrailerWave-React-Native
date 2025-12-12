//track the searches made by a user 
import { Client, ID, Query, TablesDB } from 'react-native-appwrite';
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;



const client = new Client()
 .setEndpoint('https://cloud.appwrite.io/v1')
 .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);



const tablesDB = new TablesDB(client);






 interface MovieItemObjInterface {
adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}



export const updateSearchCount =async (query:string, movie:MovieItemObjInterface) =>{

    //check if a record of that search has already been stored
    //if a document is found increment the searchCound field 
    //if no document is found 
      //create a new document in Appwrite database-> 1 
    console.log('query',query,'movie',movie);

      try {

        const finalQuery = query.trim().toLowerCase();
        if(typeof finalQuery !=='string' || finalQuery.length === 0){
            return;
        }
            const result = await tablesDB.listRows({
              databaseId: DATABASE_ID,
              tableId: COLLECTION_ID,
              queries: [Query.equal("searchTerm", finalQuery)]
            });


        //    [Query.equal("movie_id", movie.id)]
          
            if(result?.rows?.length > 0){
              const existingMovie = result.rows[0];
          
          
          await tablesDB.updateRow({
            databaseId: DATABASE_ID,
            tableId: COLLECTION_ID,
            rowId: existingMovie.$id,
            data: {
              count: existingMovie.count + 1
            }
          });
        }

            else{
                  // Create new record
          await tablesDB.createRow({
            databaseId: DATABASE_ID,
            tableId: COLLECTION_ID,
            rowId: ID.unique(), // Generate a unique ID for the row
            data: {
              searchTerm: finalQuery,
              movie_id:movie.id,
              count: 1,
              poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`,
              title:movie.title,
            }
          });
            }
    } catch (error) {
        console.log(error);
        throw error;
      }          


}



//FETCH TRENDING MOVIES 
export const GET_TRENDING_MOVIES_API = async()=>{
    try {

              const result = await tablesDB.listRows({
              databaseId: DATABASE_ID,
              tableId: COLLECTION_ID,
              queries: [Query.limit(10),Query.orderDesc("count")]
            });

            console.log('result',result);
        return result.rows?.length > 0 ? result.rows : null ;
        // return result.rows as unknown as TrendingMovie []
     } catch (error) {
        console.log(error);
        return null; 
    }

}