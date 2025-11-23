import { ThemeContext } from '@/assets/ThemeProvider';
import { Feather } from '@expo/vector-icons';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { SelectList } from 'react-native-dropdown-select-list';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme,
    toggleTheme: (newTheme: Theme) => void;
}

const addPicture = () => {

    const context = useContext(ThemeContext);
    if (!context) {
        return <Text>! No Context available !</Text>
    }

    const { theme, toggleTheme } = context; //destructuring - деструктуризація!

    const handleToggleTheme = () => {
        const newTheme = theme == 'light' ? 'dark' : 'light';
        toggleTheme(newTheme);
    }

    const [file, setFile] = useState<string | null>(null);
    const [base64, setBase64] = useState<string | null>(null);
    const [tags, setTags] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [listTag, setListTag] = useState([]);
    const [selectedTag, setSelectedTag] = useState('');

    const pickImage = async () => {
        const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync(); //дозвіл на камеру
        if (status !== 'granted') {
            Alert.alert("Permission Denied!", "You did not receive camera permission!")
        }
        else {
            //щоб вибрати фото з галереї:
            // const result = await ImagePicker.launchImageLibraryAsync({
            //     allowsEditing: true,
            //     aspect: [3, 4],
            //     quality: 1
            // }); 

            //щоб робити фото з камери:
            const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [3, 4],
                quality: 1
            });

            if (!result.canceled) {
                setFile(result.assets[0].uri);
                setError(null);
            }
        }
    }

    const imageToBase64 = async () => {
        try {
            if (!file) return;
            fetch(file).
                then(response => response.arrayBuffer()).
                then(data => {
                    const b64 = btoa(new Uint8Array(data).reduce((item, byte) => item + String.fromCharCode(byte), ''));   //Byte To Alpha(text)
                    setBase64(b64);
                });
        }
        catch (error) {
            console.log(error);
            setError(String(error));
            return null;
        }
    }

    //fetch
    // const uploadImage = async () => {
    //     if (!base64) return;
    //     if (!tags && !selectedTag) return;
    //     try {
    //         const url = 'http://192.168.1.116:5020/api/pictures';
    //         const response = await fetch(url, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({
    //                 tags: `${tags ? tags : selectedTag}`,
    //                 data: `${base64}`,
    //                 sendBy: DeviceInfo.getModel(),
    //                 createdAt: new Date()
    //             }),
    //         });
    //         const data = await response.json();
    //         console.log("UploadImage");

    //         console.log(data);
    //     }
    //     catch (error) {
    //         console.log(error);
    //         setError(error as string);
    //         return null;
    //     }
    // }

    //axios
    const uploadImage = async () => {
        if (!base64) return;
        if (!tags && !selectedTag) return;
        try {
            const url = 'http://192.168.1.110:5020/api/pictures';
            const toSend = {
                tags: `${tags ? tags : selectedTag}`,
                // data: `"data.image/jpeg;base64",${base64}`,
                data: `${base64}`,
                sendBy: DeviceInfo.getModel(),
                createdAt: new Date()
            }
            const response = await axios.post(url, toSend, { method: 'POST', headers: { 'Content-Type': 'application/json' } });
            console.log(response.data);
        }
        catch (error) {
            console.log(error);
            setError(error as string);
            return null;
        }
    }

    //fetch
    // const getTagList = async () => {
    //     const url = "http://192.168.1.116:5020/api/pictures/tags";
    //     const response = await fetch(url, {method: 'GET'});
    //     if (response.ok){
    //         const data = await response.json()
    //         console.log(data);
    //         const names =  data.map( (item: any) => item.tagName );
    //         setListTag(names);
    //     }
    //     else
    //     {
    // console.log(response.statusText);
    // setError(response.statusText as string);
    // return null; 
    //     }
    // }

    //axios
    const getTagList = async () => {
        const url = "http://192.168.1.110:5020/api/pictures/tags";
        const response = await axios.get(url, { method: 'GET' })
        if (response.status == 200) {
            setListTag(response.data);
            const names = response.data.map((item: any) => item.tagName);
            setListTag(names);
        } else {
            console.log(response.statusText);
            setError(response.statusText as string);
            return null;
        }

    }

    useEffect(() => {
        uploadImage()
    }, [base64]);

    useEffect(() => {
        getTagList()
    }, []);

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 16,
            backgroundColor: theme == 'light' ? "#ffc1c1ff" : '#01396dff',
        },
        header: {
            fontSize: 20,
            marginBottom: 16,
            color: theme == 'light' ? '#000000ff' : '#fff',
            
        },
        button: {
            backgroundColor: "#007AFF",
            padding: 10,
            borderRadius: 8,
            marginBottom: 16,
            marginTop: 8,
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.4,
            shadowRadius: 4,
            elevation: 5,
        },
        buttonText: {
            color: "#FFFFFF",
            fontSize: 16,
            fontWeight: "bold",
        },
        imageContainer: {
            borderRadius: 8,
            marginBottom: 16,
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.4,
            shadowRadius: 4,
            elevation: 5,
        },
        image: {
            width: 200,
            height: 200,
            borderRadius: 8,
        },
        errorText: {
            color: "red",
            marginTop: 16,
        },
        form: {
            backgroundColor: theme == 'light' ? "#ffe2adff" : '#2b2a2aff',
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "silver",
            padding: 10,
        },
        textInput: {
            borderRadius: 10,
            borderWidth: 3,
            borderColor: theme == 'light' ? "#ffc1c1ff" : '#0c0000ff',
            padding: 5,
            backgroundColor: theme == 'light' ? "#fff" : '#646363ff',

        },
        box: {
            backgroundColor: theme === 'light' ? '#fff' : '#222',
            borderRadius: 8,
            borderWidth: 1,
            borderColor: theme === 'light' ? '#ccc' : '#555',
            paddingHorizontal: 10,
            marginVertical: 10,
        },
        boxInput: {
            color: theme === 'light' ? '#000' : '#fff',
            fontSize: 16,
        },
        dropdown: {
            backgroundColor: theme === 'light' ? '#fff' : '#333',
            borderRadius: 8,
        },
        dropdownItem: {
            paddingVertical: 10,
            paddingHorizontal: 15,
        },
        dropdownText: {
            color: theme === 'light' ? '#000' : '#fff',
            fontSize: 16,
        }
    });

    return (
        <View style={styles.container}>
            <Text style={styles.header}>
                <Pressable onPress={handleToggleTheme} >
                    {theme === 'light' ? <Feather name="sun" size={30} color="orange" /> : <Feather name="moon" size={30} color="orange" />}
                </Pressable>
                Add Image:
            </Text>
            <Pressable style={styles.button} onPress={pickImage}>
                <Text style={styles.buttonText}>Choose Image</Text>
            </Pressable>

            <View style={styles.form}>
                <TextInput style={styles.textInput} onChangeText={(text) => setTags(text)} value={tags} placeholder='Enter your tag' placeholderTextColor={theme == 'light' ? '#000000ff' : '#fff'} />
                <SelectList
                    boxStyles={styles.box}
                    inputStyles={styles.boxInput}
                    dropdownStyles={styles.dropdown}
                    dropdownItemStyles={styles.dropdownItem}
                    dropdownTextStyles={styles.dropdownText}
                    data={listTag}
                    search={false}
                    save="value"
                    setSelected={(item: string) => setSelectedTag(item)}

                />
                <Pressable style={styles.button} onPress={() => (imageToBase64())}>
                    <Text style={styles.buttonText}>Upload Image</Text>
                </Pressable>
            </View>

            {file ? (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: file }} style={styles.image} />
                </View>
            ) : (
                <Text style={styles.errorText}>{error}</Text>
            )}
        </View>
    );
}

export default addPicture;

