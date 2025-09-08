import { StyleSheet, FlatList, Text, View,Button,TouchableOpacity } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import React,{useState,useEffect} from 'react'
import { useNavigation } from '@react-navigation/native';


const Home = () => {
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const Item = ({title,id}) => {
    const navigation = useNavigation();
    const handlePostPress = () => 
    navigation.navigate('About', { postId:id, postTitle: title });
  
     return (
  
    <TouchableOpacity onPress={handlePostPress}>
      <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.title}>
      {id}
    </Text>
    </View>
    </TouchableOpacity>
  
  
);
  }


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts'); // Replace with your API endpoint
       // if (!response.ok) {
         // throw new Error(`HTTP error! status: ${response.status}`);
       // }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs only once on mount
  
//const handlePostPress = () => 
//navigation.navigate('About')




  return (
  
      <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={({item}) => <Item title={item.title} id={item.id} />}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  </SafeAreaProvider>
   //<Button title = "go to " onPress= {()=>navigation.navigate('About')} />
    
);
}



//export default App;
      
   
  


export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16
  },
  title: {
    fontSize: 32,
  },
});