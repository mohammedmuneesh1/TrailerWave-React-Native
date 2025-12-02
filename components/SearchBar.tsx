import { icons } from '@/constants/icons';
import React from 'react';
import { Image, TextInput, View } from 'react-native';

interface SearchBarInterface {
    placeholder:string;
    onPress?:()=>void;
}
const SearchBar:React.FC<SearchBarInterface> = ({placeholder,onPress}) => {
  
  
  
    return (
    <View
     className='flex-row items-center bg-dark-200
      rounded-full px-5 py-4'
     >
        <Image
         source={icons.search}
         className="size-5"
         resizeMode="contain"
         tintColor={"#ab8bff"}
        />
      <TextInput
    //   onPress={()=>onPress?.()}
     onFocus={() => onPress?.()}
      value=''
      placeholder={placeholder ? placeholder : ""}
      onChangeText={()=>{}}
      placeholderTextColor={"#a8b5db"}
      className='flex-1 ml-2 text-white !outline-none'
      /> SearchBar
    </View>
  )
}

export default SearchBar