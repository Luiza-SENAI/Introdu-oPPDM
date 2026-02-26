import {StyleSheet, View, Text, Image, Button} from 'react-native';

export default function App() {
  return (
<View style={style.conteiner}>

<Image
        source={{uri: "https://static.ndmais.com.br/2025/12/capivara.jpg" }}
        style={style.foto}
      />

  <Text>
    Aperte o botão!!!!
  </Text>

  <Button 
  title='Toque aqui...'
  onPress={()=> {
    alert("Curioso")
  }}
  />
 
</View>

  );
}
const style = StyleSheet.create({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 15,
    borderColor: "brown",
    borderRadius: 10,
  },
  foto: {
    width: 300,
    height: 300,
    resizeMode: "contain",

  }
});