import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';

export default function ScrollLoadingSeccion() {
  // Estados para los elementos de la lista y el estado de la carga
  const [elementos, setElementos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Simulamos una demora de red de 2 segundos para ver el indicador de carga
    const temporizador = setTimeout(() => {
      // Creamos un arreglo simulado con 15 elementos para habilitar el scroll
      const datosSimulados = Array.from({ length: 15 }, (_, indice) => ({
        id: indice.toString(),
        texto: `Elemento de Lista #${indice + 1}`,
      }));
      
      setElementos(datosSimulados);
      setCargando(false); // Apagamos el indicador de carga
    }, 2000);

    return () => clearTimeout(temporizador);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 5: Scroll Loading</Text>

      {/* Renderizado condicional: si está cargando muestra el indicador, si no, muestra la lista */}
      {cargando ? (
        <View style={styles.contenedorCarga}>
          <ActivityIndicator size="large" color="#34495e" />
          <Text style={styles.textoCarga}>Cargando datos del taller...</Text>
        </View>
      ) : (
        <FlatList
          data={elementos}
          keyExtractor={item => item.id}
          nestedScrollEnabled={true} // Permite un desplazamiento suave si está dentro de otra vista
          style={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.itemLista}>
              <Text style={styles.textoItem}>{item.texto}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  contenedorCarga: { padding: 20, alignItems: 'center' },
  textoCarga: { marginTop: 8, color: '#7f8c8d', fontSize: 14 },
  lista: { maxHeight: 180 }, // Limitamos la altura para forzar la aparición del scroll vertical
  itemLista: { 
    padding: 12, 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#eaeaea', 
    borderRadius: 6, 
    marginVertical: 4 
  },
  textoItem: { fontSize: 15, color: '#333' }
});