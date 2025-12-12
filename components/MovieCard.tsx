import { icons } from "@/constants/icons";
import { MovieItemObjInterface } from "@/types/MovieTypes";
import { Link } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";


interface MovieCard{
    data:MovieItemObjInterface;
}
const MovieCard: React.FC<MovieCard> = ({ data }) => {
  return (
    <Link href={`/movies/${data.id}`} asChild>
      <TouchableOpacity
        style={{
          flex: 1,
          margin: 5,
        }}
      >
        <Image
          source={{
            uri: data?.poster_path
              ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
              : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png",
          }}
          style={{
            width: "100%",
            height: 150,
            borderRadius: 10,
          }}
          resizeMode="cover"
        />

        <Text
          style={{
            color: "white",
            fontSize: 12,
            fontWeight: "600",
            marginTop: 6,
            
            
          }}
          numberOfLines={1}
        //   className="!line-clamp-1"
        >
          {data?.title ?? ""}
        </Text>




        <View
        style={{
            flexDirection:"row",
            justifyContent:"space-between",
            // backgroundColor:'yellow',
            marginTop:3,

        }}
        // className="flex-row items-center justify-between gap-x-1 w-full max-w-full  !bg-green-400"
        >

        <View
        // style={{
        //         marginTop:5,
        //     }}
        className="flex-row items-center justify-start gap-x-1 ">
            <Image
            source={icons?.star}
            className="size-4"
            />
            <Text className="text-white text-xs  font-bold  uppercase">{Math.round(data?.vote_average/2 )?? ""}</Text>
            {/* <Text className="text-white text-xs  font-medium  mt-1">{data?.release_date?.split("-")[0] ?? ""}</Text> */}
        </View>




        <View className="flex-row items-center justify-between ">
            <Text className="text-white text-xs  font-medium  mt-1">{data?.release_date?.split("-")[0] ?? ""}</Text>
            {/* <Text className="text-light-300 text-xs  font-medium  mt-1">{data?.release_date?.split("-")[0] ?? ""}</Text> */}
        </View>


        </View>








      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;


//So:
// <Link href="/movies/123" asChild>
//   <Text>hello</Text>
// </Link>

//BECOMES
// <Text onPress="go-to-route">
//   hello
// </Text>


//If you click the card, it WILL navigate to the link — because with asChild, the card itself becomes the Link.
//**YourCard becomes the clickable navigation element.