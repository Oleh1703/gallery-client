import { ThemeContext } from '@/assets/ThemeProvider';
import { Picture } from '@/services/Picture';
import axios from 'axios';
import { useLocalSearchParams } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const infoPicture = () => {

  const context = useContext(ThemeContext);
        if (!context) {
          return <Text>! No Context available !</Text>
        }
      
        const { theme, toggleTheme } = context; //destructuring - деструктуризація!
      
        const handleToggleTheme = () => {
          const newTheme = theme == 'light' ? 'dark' : 'light';
          toggleTheme(newTheme);
        }

  const { id } = useLocalSearchParams();
  const [picture, setPicture] = useState<Picture | null>(null);

  const fetchPicture = async () => {
    
    try {
      const response = await axios.get(`http://192.168.1.110:5020/api/pictures/${id}`);
      setPicture(response.data);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    fetchPicture();
  }, [id])

   const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: theme == 'light' ?  '#fff' : '#000e8fff',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
  },
  tag: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme == 'light' ? '#333' : '#ffffffff',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: theme == 'light' ? '#555' : '#93a3ffff',
    marginBottom: 5,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

  if (!picture) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

 

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: `data:image/jpeg;base64,${picture?.data}` }}
        resizeMode='cover'
        style={styles.image}
      />
      <Text style={styles.tag}>{picture?.tags}</Text>
      <Text style={styles.text}>{picture?.sendBy}</Text>
      <Text style={styles.text}>{new Date(picture?.createAt).toLocaleString()}</Text>
    </View>
  )
}

export default infoPicture;

