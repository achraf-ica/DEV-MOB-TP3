import React , {useState} from 'react';
import { View, StatusBar, StyleSheet , Text , TextInput  , Button, FlatList} from 'react-native';


const Smiat = (props) => {

    return(
      <FlatList
        data={props.props}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => <Text>{item}</Text>}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    );
};

export default function App() {
const [name , setname] = useState('') ;
const [list , setlist] = useState([]) ;
  
  return (
    <View style={styles.screen}>
      <Text>Donner un nom : </Text>
      <TextInput placeholder='Veuillez inserez votre nom' value={name} onChangeText={setname}></TextInput>
      <Button title='Ajouter' onPress={() => {
      
        setname(name);
        setlist([...list , name]) ;
        console.log(list) ;
      }}></Button>
      <Button title='clean' onPress={()=>
        {
          setlist([]);
        }
      }></Button>
      <Smiat props={list} />
    </View>
    
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
