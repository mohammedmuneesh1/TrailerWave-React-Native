import { icons } from '@/constants/icons'
import React from 'react'
import { Image, Text, View } from 'react-native'

const Profile = () => {
  return (
    <View className='bg-primary h-full px-10'>
      <View
       className='justify-center items-center
        flex-1 flex-col gap-5'
       >
        <Image
        source={icons.person}
        className="size-10"
        tintColor="#fff"
        />
        <Text className='text-white text-base'>Profile</Text>
      </View>

      <Text>Profile</Text>
    </View>
  )
}

export default Profile