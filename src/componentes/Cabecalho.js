import React from "react";
import { View, Image } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Image source={require('../img/logo01.png')} style={estilos.logo} />
    </View>
  );
}

export default Cabecalho;
