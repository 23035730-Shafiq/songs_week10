import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";

export default function App() {
    const [songs, setSongs] = useState([]);

    const myurl = "https://YOUR-RENDER-URL.onrender.com/songs"; // change this


    useEffect(() => {
        fetch(myurl)
            .then((response) => response.json())
            .then((json) => setSongs(json))
            .catch((err) => console.log(err));
    }, []);

    const renderItem = ({ item }) => (
        <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{item.title}</Text>
            <Text>{item.artist}</Text>
        </View>
    );

    return (
        <View style={{ marginTop: 50 }}>
            <FlatList
                data={songs}
                keyExtractor={(item) => String(item.song_id)}
                renderItem={renderItem}
            />
        </View>
    );
}
