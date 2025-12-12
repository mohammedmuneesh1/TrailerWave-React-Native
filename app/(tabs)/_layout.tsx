import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, Text, View } from 'react-native';

const _Layout = () => {
  return (
   <Tabs
   screenOptions={{
    tabBarShowLabel:false,
    
    
    

tabBarStyle: {
  position: 'absolute',
  left: '50%', // ✅ Position from the left edge to center
  bottom: 25,
  height: "auto",
  backgroundColor: '#0f0d23',
  borderRadius: 50,
  maxWidth: 600,
  width: '90%',
  justifyContent: 'center',
  overflow: 'hidden',
  borderWidth: 1,
  borderColor: '#0f0d23',
//   marginHorizontal:20,
  transform: [{ translateX: '-50%' }], // ✅ Shift back by half its width to center
},
    tabBarItemStyle:{
        width:'100%',
        height:"100%",
        justifyContent:'center',
        alignItems:'center'

    },

    // tabBarItemStyle: {
    //   paddingVertical: 15,  // this centers items vertically
    // },
    //   tabBarItemStyle: {
    //   marginHorizontal: 16, // space between each tab item
    // },
   }}
   >
    
    
    <Tabs.Screen 
    name="index"  // name of the function component 
    options={{
        title:'Home',
        headerShown:false,
          tabBarLabel: () => null,
         tabBarIcon:({focused})=>(
            <>
            <TabIcon
            focused={focused}
            icons={icons.home}
            title='Home'
            />
            </>
        )
        // tabBarButton: () => null, // hide bottom tab
    }}
    />

    <Tabs.Screen 
    name="profile"  // name of the function component 
    options={{headerShown:false,
        tabBarLabel: () => null,
         tabBarIcon:({focused})=>(
            <>
            <TabIcon
            focused={focused}
            icons={icons.person}
            title='Profile'
            />
            </>
        )    


    }}
    

    />
    <Tabs.Screen 
    name="saved"  // name of the function component 
    options={{headerShown:false,
        tabBarLabel: () => null,
         tabBarIcon:({focused})=>(
            <>
            <TabIcon
            focused={focused}
            icons={icons.save}
            title='Saved'
            />
            </>
        )    
    }}
    />

    <Tabs.Screen 
    name="search"  // name of the function component 
    options={{
            headerShown:false,
            tabBarLabel: () => null,
           tabBarIcon:({focused})=>(
            <>
            <TabIcon
            focused={focused}
            icons={icons.search}
            title='Search'
            />
            </>
        )    


    }}
    />
    
  
     tabs welcome everyone 
   </Tabs>
  )
}

export default _Layout;




interface TabIconInterface {
    focused:boolean
    icons:any;
    title:string;
}
const TabIcon:React.FC<TabIconInterface> = ({focused,icons,title})=>{
    if(focused){
      return  (
         <ImageBackground
            source={images.highlight}
            className=' flex flex-row w-full flex-1 min-w-[100px] min-h-12  justify-center items-center
            rounded-full overflow-hidden'
            >
                <Image 
                source={icons}
                tintColor={"#151312"}
                className='size-5'
                />
                <Text className='text-secondary text-[12px]  font-semibold ml-2'>{title}</Text>
        </ImageBackground>
        );
    }

return(

        
    <View
            // className='flex flex-row w-full flex-1 min-w-[112px] min-h-14 mt-4 justify-center items-center
            // rounded-full overflow-hidden'
            className='size-full justify-center items-center rounded-full '
            >
                <Image 
                source={icons}
                tintColor={"#A8B5DB"}
                />
                {/* <Text className='text-secondary text-[12px]  font-semibold '>{title}</Text> */}
        </View>
    )

}