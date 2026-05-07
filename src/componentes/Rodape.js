import React from "react";
import { View, Image } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Image source={require('../img/logo01.png')} style={estilos.logo} />
    </View>
  );
}

export default Rodape;
