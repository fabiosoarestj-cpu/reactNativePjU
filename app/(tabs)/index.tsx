
import React from 'react';
import { View,Image,Text, StyleSheet } from 'react-native';
 {/importacao de componentes core/}


import Perfil from '@/assets/images/perfil.png';
import Capa from '@/assets/images/fundo.jpg';
 {/imagens do projeto/}


import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image source={Capa} style={styles.img}/>

      <Image source={Perfil} style={styles.fotoPrefil}/>

      <Text style={styles.titulo}>Fábio Soares</Text>
      <Text style={styles.texto}>Estudante fullstack: HTML, CSS, JavaScript, React, React-Native, Laravel.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    gap:20,
    backgroundColor:'white',
    alignItems:'center',
  },
  img:{
    width:500,
    height:400,
  },
  fotoPrefil:{
    width:150,
    height:150,
    
  },
  titulo:{
    fontSize:26,
    fontWeight:'bold',
  },
  texto:{
    textAlign:'center',
  },

});
