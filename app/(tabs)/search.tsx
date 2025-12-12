import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { FETCH__MOVIE_BY_SEARCH_OR_POPULAR_API } from '@/services/api';
import { updateSearchCount } from '@/services/appwrite';
import useFetch from '@/services/useFetch';
import React, { useEffect } from 'react';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';

const Search = () => {

    const [searchQuery,setSearchQuery] = React.useState('');
    const {data:movies,
      loading:moviesLoading,
      error:moviesError,
      reset,
      setData,
      refetchFn
    
    } =
     useFetch(()=> 
      FETCH__MOVIE_BY_SEARCH_OR_POPULAR_API(searchQuery)
     ,false);



    //  useEffect(()=>{
    //    const fetchMovieFn =setTimeout(async()=>{
    //     if(searchQuery.trim()){
    //           setData(null);
    //           await refetchFn();
    //           await wait(5000);  
    //           if(movies?.length > 0 && movies?.[0]){
    //             await updateSearchCount(searchQuery,movies[0]);
    //           }
    //     }
    //     else{
    //       reset()
    //     }
    //   },500);
    //   return ()=> clearTimeout(fetchMovieFn);
    //  },[searchQuery]);


  useEffect(() => {
    const fetchMovieFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        // Pass a callback to get fresh data
        await refetchFn(async (freshMovies) => {
          if (freshMovies?.length > 0 && freshMovies[0]) {
            await updateSearchCount(searchQuery, freshMovies[0]);
          }
        });
      } else {
        reset();
      }
    }, 500);
    return () => clearTimeout(fetchMovieFn);
  }, [searchQuery]);


  return (
    <View className='bg-primary h-full text-white'>

      <Image
      source={images.bg}
      className='flex-1 absolute inset-0 w-full h-full z-0'
      resizeMode='cover'
/>

    <FlatList
    data={movies}
    keyExtractor={(item)=>item.id.toString()}
    renderItem={({item})=>(<MovieCard data={item} /> )}
    numColumns={3}
    columnWrapperStyle={{
      justifyContent:'flex-start',
      gap:5,  //works basically on horizontally 
      marginBottom:10, //to give gap use marginBottom
      padding:10,
    }}
    contentContainerStyle={{paddingBottom:100}}
    ListHeaderComponent={
      <>
      <View className='w-full flex-row justify-center mt-20 items-center'>
        <Image
        source={icons.logo} 
        className='!w-12 !h-10'
        resizeMode='contain'
        />
      </View>

      <View className='my-5'>
         <SearchBar 
         placeholder='Search Movies...'
         value={searchQuery}
         onChangeText={(text:string)=>setSearchQuery(text)}


         />
      </View>

      {
        moviesLoading  && (
          <ActivityIndicator size='large' color={'#0000ff'} 
          className='my-3'
          />
        )
      }

      {
        moviesError && (
          <Text
           className='text-red-500 text-center text-lg'>
            Error: {moviesError?.message}
            </Text>
        )
      }

      {
        !moviesLoading
         && !moviesError 
         && searchQuery.trim() && movies?.length > 0 && (
          <Text className='text-xl text-white font-bold'>
            Search Results for{' '}
            <Text className='text-accent'></Text>

          </Text>
        )
      }







      
      </>
    }

    ListEmptyComponent={
      !moviesLoading && !moviesError ? (
        <View 
        style={{
          maxWidth:'100%',
          width:"100%",
          // backgroundColor:"yellow"
        }}
        className='mt-10 px-5'
        
        >
            <Text 
            className='text-center text-white'
            >
              {searchQuery.trim() ?'No Movies Found' : 'Search for a Movie'}
            </Text>
        </View>
      ):null}
    />
    </View>
  )
}

export default Search