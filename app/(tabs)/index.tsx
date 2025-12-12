import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import TrendingCard from '@/components/TrendingCard'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { FETCH_POPULAR_MOVIES_API } from '@/services/api'
import { GET_TRENDING_MOVIES_API } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import { useFocusEffect } from '@react-navigation/native'
import { useRouter } from 'expo-router'
import React from 'react'
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from 'react-native'

const Index = () => {

  const router = useRouter();

const {
  data: movies,
  loading: moviesLoading,
  error: moviesError,
} = useFetch(() => FETCH_POPULAR_MOVIES_API());


const {data:trendingMovies , loading:trendingMoviesLoading, error:trendingMoviesError, refetchFn} = useFetch(()=> GET_TRENDING_MOVIES_API());





useFocusEffect(
  React.useCallback(() => {
    refetchFn();
  }, [])
);




  return (
   <View className='flex-1 w-full h-full bg-primary'>
  {/* <Image
    source={images.bg}
    className='absolute w-full h-full z-0'
    resizeMode='cover'
  /> */}
  <Image
  source={images.bg}
  style={{
    position: 'absolute',
    top: 0,
    left: 0,
    right:0,
    bottom:0,
    width: '100%',
    height: '100%',
  }}
      // className='absolute !w-full !h-full z-0 left-0 top-0 '
  resizeMode="cover"
/>




<ScrollView className='flex-1 px-5'
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    minHeight:"100%",
    paddingBottom:10
  }}
  
  >
  <Image source={icons.logo}
  className='!w-12 !h-10 mt-20 mb-5 mx-auto'/>


  {
  moviesLoading || trendingMoviesLoading ? (
<ActivityIndicator
 size="large" 
 color="#000ff" 
 className='mt-10 self-center'
/>
  ):(
    moviesError || trendingMoviesError ? (
      <Text>Error:{moviesError?.message || trendingMoviesError?.message}</Text>
    ):(
      //  {/*SEARCH BAR START */}
  <View className='flex-1 mt-5'>
    <SearchBar
    onPress = {()=>router.push('/search')}
    placeholder="Search for a movie"
    value=''
    onChangeText={(text:string)=>{}}
    />

    {
      trendingMovies && (
        <View className='mt-10 w-full max-w-full'>
 <Text className='text-lg text-white font-bold mt-3 mb-3'>Trending Movies</Text>

     <FlatList
     horizontal
     showsHorizontalScrollIndicator={false}
    data={trendingMovies}
    renderItem={({item,index})=>(
        <TrendingCard
        data={item as any}
        index={index}
        />
    )}
    keyExtractor={(item)=>item.movie_id.toString()}
    className='mt-2 pb-5 !w-full !max-w-full'
    scrollEnabled={true}
     //“Do NOT scroll, stay frozen, let your parent container handle scrolling.”
//: The FlatList can't scroll, User cannot swipe it, It behaves like a static grid , The parent ScrollView (or screen) does the scrolling instead
    />


        </View>
      )

    }



    <Text className='text-lg text-white font-bold mt-3 mb-3'>Latest Movies</Text>
    <FlatList
    data={movies}
    renderItem={({item})=>(
      <MovieCard
      data={item}
      />
    )}

    keyExtractor={(item)=>item.id.toString()}
    numColumns={3}
    columnWrapperStyle={{
      justifyContent:'flex-start',
      gap:5,  //works basically on horizontally 
      // paddingRight:5,
      marginBottom:10, //to give gap use marginBottom
    }}
    className='mt-2 pb-32'
    scrollEnabled={false} //“Do NOT scroll, stay frozen, let your parent container handle scrolling.”
//: The FlatList can't scroll, User cannot swipe it, It behaves like a static grid , The parent ScrollView (or screen) does the scrolling instead
    />


    

  </View>
  // {/*SEARCH BAR END */}
    )
    
  )
}


  </ScrollView>




</View>
  )
}

export default Index