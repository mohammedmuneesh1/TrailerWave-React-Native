




//--------------------------------------- 02-12-2025 START -------------------------------------------------

    1) alignSelf: 'center', // ⚠️⚠️⚠️ similar affect to marginHorizontal auto , but dont work with position:absolute 


     tabBarStyle: {
    //   paddingVertical: 20, // top & bottom padding
    //   paddingHorizontal: 20, // left & right padding
       height: "auto",           // increase total height if needed
        backgroundColor: '#0f0d23', // optional
        borderRadius:50,
        maxWidth: 600,
        width:'100%',
        justifyContent: 'center', // optional
        overflow:'hidden',
        marginHorizontal:20,
        alignSelf: 'center', // ⚠️⚠️⚠️
        //  marginHorizontal: 'auto', 
        marginBottom:25,
        borderWidth:1,
        borderColor: '#0f0d23',
    //   borderTopWidth:0,
    },

    IF MAXWIDTH GIVEN , THEN IT WILL MOVE TO LEFT SIDE FROM CENTER  MARGINHORIZONTAL SET AS 20 TO PREVENT TOUCHING ON LEFT AND RIGHT SCREEN OF THE TAB . 
    SO THAT'S WHY WE USE     alignSelf: 'center', // ⚠️⚠️⚠️  
    THIS MAKE THE MARGINALHORIZONTAL AUTO EFFECT,
    imp: we will be using absolute position for tabs to take screen take full height otherwise it leave space for tabs. so alignself dont work with absolute postion  



2) <ScrollView className='flex-1 px-' /> react native element are default flex col ?

Yes — in React Native, all layout containers (like <View> and <ScrollView>) use Flexbox by default, but with some important defaults:


1️⃣ Default Flex Direction
<View> and <ScrollView> default to flexDirection: 'column'

This means children stack vertically by default.

⚠️ Unlike CSS on the web, the default is column, not row. ⚠️
display: 'flex' is always applied by default, so you don’t need flex:1 unless you want it to expand to fill parent.



3)so flex-1 given time it will take full height right?

Exactly ✅ — in React Native, flex-1 means:

Take all available space in the parent along the main axis.

For a container with flexDirection: 'column' (the default), the main axis is vertical, so flex-1 makes the component expand to fill the full height of the parent.




4) IMAGE TAG HEIGHT AND WIDTH 

<Image source={icons.logo}
  className='!w-12 !h-10 mt-20 mb-5 mx-auto'
  />  

  IT REQUIRING THE !IMPORTATN TO MAKE THE HEIGHT & WIDTH ACCORDING TO OUR LIKE 

  OR     USE 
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

STYLE IT WILL WORK FINE 





5)   contentContainerStyle={{
    minHeight:"100%",
    paddingBottom:10
  }}


IMP:::::
⚠️⚠️⚠️⚠️ In React Native, all numeric values are interpreted as density-independent pixels (dp) — basically 1 unit = 1px on standard density screens, scaled automatically on high-DPI screens.⚠️⚠️⚠️⚠️


paddingBottom: 10 → 10dp, roughly 10 pixels on standard screens.

It does not multiply by 4 or any Tailwind scale, because this is a plain style object, not a Tailwind class.




6) tintColor property of Image 

Yes — in React Native, the tintColor property changes the color of the image, but only for Image components that are either PNG icons or vector-like images (usually monochrome).   


🔹 How it works

tintColor applies a color overlay on the image.

It essentially recolors all non-transparent pixels of the image to the given color.

Works well for icon images (like search.png) that are single-color.



<Image
  source={icons.search}
  style={{ width: 20, height: 20 }}
  resizeMode="contain"
  tintColor="#ab8fff"
/>


If your original icon is black on transparent background, it will turn purple (#ab8fff).

Transparent parts remain transparent.



❌ Limitations

For full-color images (like photos), tintColor will make the entire image a solid color, which usually looks wrong.

Works best for monochrome icons.



7)  npx expo start -c  
clean cache (component not defined issue solution)


8) onPressIn vs onPress 

1️⃣ onPressIn

Fires immediately when the user touches the component, i.e., as soon as the finger goes down.

Useful for:
-Highlighting a button or input while it’s being pressed.
-Starting animations or effects immediately.


<TouchableOpacity
  onPressIn={() => console.log('Finger down')}
>
  <Text>Press Me</Text>
</TouchableOpacity>


Logs Finger down as soon as you touch, before lifting.


2️⃣ onPress

Fires after the user taps and releases the component (i.e., finger down → up).

This is what most people think of as the “tap” action.



| Event       | Fires when                  | Typical use cases                            |
| ----------- | --------------------------- | -------------------------------------------- |
| `onPressIn` | Finger touches component    | Highlight, animate, visual feedback          |
| `onPress`   | Finger lifts from component | Trigger main action (submit, navigate, etc.) |



Normally, for inputs you handle:

onFocus → when the user starts editing

onBlur → when the input loses focus

onChangeText → for text changes






    //--------------------------------------- 02-12-2025 END -------------------------------------------------
{/* */}
{/* */}
{/* */}
{/* */}
{/* */}
{/* */}
{/* */}
{/* */}
    //--------------------------------------- 05-12-2025 START -------------------------------------------------
  

  1) const useFetch =<T> (fetchFunction:()=>Promise<T>)=>{
  
  You used <T> which means:
“Dear TypeScript, I have no clue what the return type will be, so keep it flexible but enforce correctness.”

T is a generic type parameter.
It could be anything: an object, a string, an array, a complex API response, whatever.
You don’t know the type now, but the caller will decide it later.


// const useFetch =<T> (fetchFunction:()=>Promise<T>)=>{

=>useFetch is generic.
=>The caller will pass a fetchFunction that returns Promise<T>.
=>T represents the shape of the data returned from the API.
=>Whatever T is, useFetch can keep the type safe.



2)  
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
      gap:20,  //⚠️⚠️⚠️⚠️ works basically on horizontally ⚠️⚠️⚠️⚠️
      // paddingRight:5,
      // marginBottom:10, //⚠️⚠️⚠️⚠️ to give gap use marginBottom ⚠️⚠️⚠️⚠️
    }}
    className='mt-2 pb-32'
    scrollEnabled={false} //⚠️⚠️⚠️⚠️ “Do NOT scroll, stay frozen, let your parent container handle scrolling.” ⚠️⚠️⚠️⚠️
//: ⚠️⚠️⚠️⚠️ The FlatList can't scroll, User cannot swipe it, It behaves like a static grid , The parent ScrollView (or screen) does the scrolling instead ⚠️⚠️⚠️⚠️
    />




  3)     columnWrapperStyle={{
      justifyContent:'flex-start',
      gap:5,  //works basically on horizontally 
      // paddingRight:5,
      marginBottom:10, //to give gap use marginBottom
    }} 


    can i ask you one question that the 10 and 5 changes based on screen size?


your 5px and 10px stay EXACTLY the same on every screen, no matter if the user is on a tiny 5-inch phone or an iPad the size of a dinner plate.

You put gap: 5?
It’s 5 damn pixels everywhere.

You put marginBottom: 10?
Still 10 damn pixels.
Small phone? Looks tight.
Big phone? Looks like you forgot to design properly.





4)   uri: 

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

        Remote images (URLs)
        The uri: key tells React Native: “This is a remote image. Download it from the internet.”
        If you don’t put uri, RN thinks you’re passing some random object and it refuses to load anything.

{ uri: string }



5)  appwite

npx expo install react-native-appwrite react-native-url-polyfill





6) npm install --save @react-native-masked-view/masked-view







//--------------------------------------- 05-12-2025 END -------------------------------------------------

//--------------------------------------- 12-12-2025 START -------------------------------------------------
     throw error;
     throw new Error ('Failed to fetch movie details');
        
<!-- 
{
  name: "Error",
  message: "Failed to fetch movie details",
  stack: "stack trace..."
} -->


//--------------------------------------- 12-12-2025 END -------------------------------------------------