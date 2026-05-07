import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({

  // App.js
  fundo: {
    flex: 1,
    backgroundColor: '#ddeef7',
    alignItems: 'center',
  },

  // Cabecalho
  cabecalho: {
    width: '100%',
    backgroundColor: '#b0d8ec',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingTop: 40,
  },

  // Rodapé
  rodape: {
    width: '100%',
    backgroundColor: '#b0d8ec',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },

  // Logo (cabeçalho e rodapé)
  logo: {
    width: 200,
    height: 70,
    resizeMode: 'contain',
  },

  // Conteudo / FlatList
  lista: {
    flex: 0.8,
    width: '100%',
    paddingHorizontal: 16,
  },

  // Cabeçalho da lista (ListHeaderComponent)
  cabecalhoLista: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a6b8a',
    textAlign: 'center',
    marginVertical: 12,
  },

  // Card de cada país
  card: {
    backgroundColor: '#b0d8ec',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  pais: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0d3d54',
  },
  capital: {
    fontSize: 13,
    color: '#1a6b8a',
    marginTop: 2,
  },

  // Separador entre itens
  separador: {
    height: 6,
  },
});
