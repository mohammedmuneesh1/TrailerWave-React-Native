import { icons } from '@/constants/icons';
import React from 'react';
import { Image, TextInput, View } from 'react-native';

interface SearchBarInterface {
    placeholder:string;
    onPress?:()=>void;
    value:string;
    onChangeText:(text:string)=>void

}
const SearchBar:React.FC<SearchBarInterface> = ({placeholder,onPress,value,onChangeText}) => {
  
  
  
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
      value={value}
      placeholder={placeholder ? placeholder : ""}
      onChangeText={onChangeText}
      placeholderTextColor={"#a8b5db"}
      className='flex-1 ml-2 text-white !outline-none'
      /> 
    </View>
  )
}

export default SearchBar


// read accessToken:eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMzI1ZGQ2NjRkOTM4NDFiMmViYmJjOTc2YzAxZTZiYSIsIm5iZiI6MTc2NDkxMTEzNC4zNTksInN1YiI6IjY5MzI2ODFlMWE0MWI4NWFmYzM2ZTM2ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Pg-pvPXEuAqYCRUkixbF2D-Esr22f0yghyml8O739Qg
// api key : b325dd664d93841b2ebbbc976c01e6ba
