import SearchBar from '@/components/SearchBar'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useRouter } from 'expo-router'
import React from 'react'
import { Image, ScrollView, View } from 'react-native'

const Index = () => {

  const router = useRouter();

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

  {/*SEARCH BAR START */}
  <View className='flex-1 mt-5 bg-green-400 text-red-400'>
    <SearchBar
    onPress = {()=>router.push('/search')}
    placeholder="Search for a movie"
    />
  </View>
  {/*SEARCH BAR END */}
  </ScrollView>




</View>
  )
}

export default Index