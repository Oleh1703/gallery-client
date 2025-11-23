import { ThemeContext } from "@/assets/ThemeProvider";
import Card from "@/services/card";
import { Feather } from '@expo/vector-icons';
import { useContext, useEffect, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Picture } from "../services/Picture";

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme,
  toggleTheme: (newTheme: Theme) => void;
}

export default function Index() {

  const context = useContext(ThemeContext);
  if (!context) {
    return <Text>! No Context available !</Text>
  }

  const { theme, toggleTheme } = context; //destructuring - деструктуризація!

  const handleToggleTheme = () => {
    const newTheme = theme == 'light' ? 'dark' : 'light';
    toggleTheme(newTheme);
  }

  const [pictures, setPictures] = useState<Picture[] | null>(null);
  const [loading, setLoading] = useState(false);



  const fetchPictures = async () => {
    try {
      const response = await fetch("http://192.168.1.110:5020/api/pictures");
      const data = await response.json();
      setPictures(data);

    } catch (e) {
      console.log("Failed to fetch the Pictures", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPictures();
  }, [])

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'space-between',
      paddingHorizontal: 10,
      backgroundColor: theme == 'light' ? "#fff" : '#030303ff',
    },
    switch: {
      alignItems: 'center'
    }
  })

  return (

    <View style={styles.container}>

      <View style={styles.switch}>
        <Pressable onPress={handleToggleTheme} >
          {theme === 'light' ? <Feather name="sun" size={30} color="orange" /> : <Feather name="moon" size={30} color="orange" />}
        </Pressable>
      </View>

      <ScrollView>
        <View>
          <FlatList
            data={pictures}
            renderItem={({ item }) => (<Card {...item} />)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            onEndReachedThreshold={0.3} //прокрутимо 0.3 списку тоді дозавантажуться ще фільми
          >
                  //
          </FlatList>
        </View>
      </ScrollView>
    </View>
  );
}
