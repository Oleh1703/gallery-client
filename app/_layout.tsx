import { Tabs } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import ThemeProvider, { ThemeContext } from "@/assets/ThemeProvider";
import { useContext } from "react";
import { Pressable } from "react-native";

export default function RootLayout() {
      
        const { theme, toggleTheme } = useContext(ThemeContext); 
      
        const handleToggleTheme = () => {
          const newTheme = theme == 'light' ? 'dark' : 'light';
          toggleTheme(newTheme);
        }

  return <ThemeProvider>
  <Tabs screenOptions={{
    tabBarItemStyle: {
      width: '100%',
      height: '100%',
      justifyContent: 'center'
    },
    tabBarStyle: {
      backgroundColor: 'black',
      borderRadius: 50,
      marginHorizontal: 20,
    }
  }}>

    <Tabs.Screen name='login' options={{
      title: '',
      headerShown: false,
      tabBarIcon: (({color}) => <>
      <Ionicons name={'person'} color={color} size={22}/>
      </>),
    }} />

    <Tabs.Screen name = "index" options={{
      title: "",
      headerShown: false,
      tabBarIcon: (({color}) => <>
        <Ionicons name={'home'} color={color} size={22} />
      </>),
    }} />

    <Tabs.Screen name = "addPicture" options={{
      title: "",
      headerShown: false,
      tabBarIcon: (({color}) => <>
        <Ionicons name={'add'} color={color} size={22} />
      </>),
    }} />

    <Tabs.Screen name = "infoPicture" options={{
      title: "",
      headerShown: false,
      tabBarIcon: (({color}) => <>
        <Ionicons name={'information-circle'} color={color} size={22} />
      </>),
    }} />

  </Tabs>
  </ThemeProvider>
}


