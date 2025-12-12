

import { images } from '@/constants/images';
import { TrendingMovieItemInterface } from '@/types/MovieTypes';
import MaskedView from '@react-native-masked-view/masked-view';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface TrendingMovieInterface {
     data:TrendingMovieItemInterface;
     index:number;
}
const TrendingCard: React.FC<TrendingMovieInterface> = ({ data, index }) => {
  return (
    <Link
      href={`/movies/${data.movie_id}`}
      asChild
    >
      <TouchableOpacity
        style={{
          
          borderRadius: 10,
          margin: 5,
          position: 'relative'
        }}
        className='w-32 md:w-48'
      >
        <Image
          source={{
            uri: data?.poster_url
              ? `https://image.tmdb.org/t/p/w500${data?.poster_url}`
              : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png",
          }}
          className='!w-32 md:!w-48 !h-48 rounded-lg '
          resizeMode="cover"
        />

        <View
        //   style={{
        //     position: 'absolute',
        //     bottom: 36,
        //     left: -14,
        //     paddingHorizontal: 8,
        //     paddingVertical: 4,
        //     borderRadius: 20,
        //   }}
        className='absolute bottom-9 -left-3.5 px-2 py-1 '
        >
          <MaskedView
            maskElement={
              <Text
            //    style={{ fontWeight: 'bold', color: 'white', fontSize: 28 }}
            className='font-bold text-white  text-6xl' >
                {index + 1}
              </Text>
            }
          >
            <Image
              source={images.rankingGradient}
              className='size-14'
            //   style={{ width: 56, height: 56 }}
              resizeMode="cover"
            />
          </MaskedView>
        </View>
        <Text
        className='font-bold text-sm mt-2 text-white'
        numberOfLines={2}
        >{data?.title ?? ""}</Text>

      </TouchableOpacity>
    </Link>
  );
};


export default TrendingCard