import { Link } from 'expo-router'
import React, { useContext, useEffect } from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Picture } from "../services/Picture";
import { ThemeContext } from '@/assets/ThemeProvider';

const Card = ({ id, data, tags, createAt, sendBy }: Picture) => {

  const context = useContext(ThemeContext);
      if (!context) {
        return <Text>! No Context available !</Text>
      }
    
      const { theme, toggleTheme } = context; //destructuring - деструктуризація!
    
      const handleToggleTheme = () => {
        const newTheme = theme == 'light' ? 'dark' : 'light';
        toggleTheme(newTheme);
      }

  const styles = StyleSheet.create({
  card: {
    flex:1,
    backgroundColor: '#FFA726',
    borderRadius: 12,
    borderColor: theme == 'light' ? '#570843ff' : '#fff',
    borderWidth: 3,
    width: '48%', // дві картки в ряд, але з відступом
    margin: '1%',
  },
  image: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  info: {
    padding: 10,
    backgroundColor: theme == 'light' ? '#ff9a02ff' : '#002f6dff',
    alignItems: 'center',
  },
  tags: {
    fontSize: 14,
    fontWeight: '600',
    color: theme == 'light' ? '#333' : '#fff',
    marginBottom: 4,
  },
  date: {
    color: theme== 'light' ? '#777' : '#88b2ffff',
    fontSize: 12,
  },
});

    return (
        <Link href={{ pathname: '/infoPicture', params: { id: String(id) } }} asChild >
            <Pressable style={styles.card}>
                <Image
                    source={{ uri: `data:image/jpeg;base64,${data}` }}
                    resizeMode='cover'
                    style={styles.image}
                />
                <View style={styles.info}>
                    <Text style={styles.tags} numberOfLines={1}>{tags}</Text>
                    <Text style={styles.date}>{createAt?.split('-')[0]}</Text>
                    {/* <Text>{sendBy}</Text> */}
                </View>

            </Pressable>
        </Link>
    )

    
}

export default Card;

