import { icons } from '@/constants/icons';
import { FETCH_MOVIE_DETAILS_API } from '@/services/api';
import useFetch from '@/services/useFetch';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';



 const MovieDetailsByIdPage = () => {
    const {id} = useLocalSearchParams();
    const router = useRouter();
    console.log('this is the id',id);
    const {data:movieData , loading:movieLoading, error:movieError, refetchFn} = useFetch(()=> FETCH_MOVIE_DETAILS_API(id as string));

    if(movieLoading){
     return(
    <View
     className='bg-primary h-full text-white
      flex-col items-center justify-center'>
        <ActivityIndicator
          size="large" 
          color="#ffffff"
         //  className='mt-10 self-center'
         />
      </View>
    );
    }

  return (
    <>
        <Stack.Screen options={{ headerShown: false }} /> {/* TO HIDE THE TOP NAVIGATION BAR START */}
    <View className='bg-primary h-full text-white' >
      <ScrollView
      contentContainerStyle={{paddingBottom:80}}
      >

        {/*IMAGE START */}
        <View>
          <Image
          source={{uri: `https://image.tmdb.org/t/p/w500${movieData?.poster_path}`}}
          className='!w-full  !h-[400px]'
          resizeMode='stretch'
          // className='!w-full  !aspect-[16/15]'
          />
        </View>
        {/*IMAGE END */}

        <View
         className='flex-col items-start justify-center mt-5 px-5'
         >
          <Text className='text-white font-bold text-xl' >{movieData?.title}</Text>
          
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">{movieData?.release_date?.split('-')[0]}</Text>
            <Text className="text-light-200 text-sm">{movieData?.runtime}m</Text>
          </View>

          <View className='flex-row 
          items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
            <Image 
            source={icons.star}
            className='size-4'
             />
             <Text className="text-white font-bold text-sm">{Math.round(movieData?.vote_average ?? 0)  } /10 </Text>
             <Text className="text-white font-bold text-sm">({movieData?.vote_count} Votes)</Text>
          </View>


{/*MovieInfo + Genres START */}
<MovieInfo  label='Overview' value={movieData?.overview} />
<MovieInfo  label='Genres' value={movieData?.genres?.map((g:any)=>g.name)?.join('-') || "N/A"  } />
{/*MovieInfo + Genres  END */}

{/* movie budget + revenue start  */}
 <View className='flex flex-row justify-start gap-5 w-full '>
 <MovieInfo 
  label='Budget'
   value={movieData?.budget ?  `$${movieData?.budget / 1_000_000} million` :"N/A" } />

 <MovieInfo 
  label='Revenue'
   value={movieData?.revenue ?  `$${movieData?.revenue / 1_000_000} million` :"N/A" } />


  </View> 
  {/* movie budget + revenue end  */}

  {/* production companies start  */}
<MovieInfo  
label='Production Companies'
 value={movieData?.production_companies?.map((g:any)=>g.name)?.join(', ') || "N/A"  } 
 />


  {/* production companies end  */}




        </View>


      </ScrollView>


      <TouchableOpacity 
      onPress={() => router.back()}
      className='absolute bottom-6 left-0 right-0
       mx-5 bg-accent rounded-lg py-3.5
        flex flex-row items-center justify-center z-50 '
      >
        <Image source={icons.arrow}
        className='size-5 mr-1 mt-0.5 rotate-180'
        tintColor='#fff'
        />
        <Text className='text-white font-semibold
         text-base'>Back</Text>

        
      </TouchableOpacity>


      






      {/* <Text className='text-white'>[id]</Text> */}
    </View>
    </>
  )
}

export default MovieDetailsByIdPage;



const MovieInfo = ({label,value}:{label:string,value:string})=>{
  return (
    <View
    className="flex-col items-start justify-center mt-5">
      <Text className="text-light-200 font-normal text-sm ">
        {label}
      </Text>
      <Text className="text-light-100 font-bold text-sm mt-2 text-justify">
        {value || "N/A"}
      </Text>
    </View>
  )
}