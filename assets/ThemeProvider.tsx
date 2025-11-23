import { createContext, PropsWithChildren, useEffect, useState } from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme,
  toggleTheme: (newTheme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextType>({theme: 'light', toggleTheme: ()=>{}});

const ThemeProvider = ({children}: PropsWithChildren<{}>) => {

  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState( (colorScheme as Theme) || 'light' );

  useEffect(()=>{
    const getThemeFromStorage = async () => {
      try{
        const savedTheme = await AsyncStorage.getItem('theme');
        if(savedTheme == 'light' || savedTheme == 'dark'){
          setTheme(savedTheme);
        }
      }
      catch(e){
        console.log("LocalStorageError: " + e);  
      }
    }

    getThemeFromStorage();

  },[]);

  useEffect(()=>{
    if(colorScheme == 'light' || colorScheme == 'dark'){
      setTheme(colorScheme);
    }
  },[colorScheme]);

  const toggleTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    AsyncStorage.setItem('theme', newTheme);
  }

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider

const styles = StyleSheet.create({})