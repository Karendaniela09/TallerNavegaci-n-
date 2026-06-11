import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';

export default function ScrollLoadingSeccion() {
  const [elementos, setElementos] = useState([]);
  const [cargandoInicial, setCargandoInicial] = useState(true);
  // Nuevo estado para controlar cuando se cargan más elementos al hacer scroll
  const [cargandoMas, setCargandoMas] = useState(false);

  // 1. Carga inicial de datos
  useEffect(() => {
    const temporizador = setTimeout(() => {
      const datosSimulados = Array.from({ length: 10 }, (_, indice) => ({
        id: indice.toString(),
        texto: `Elemento de Lista #${indice + 1}`,
      }));
      
      setElementos(datosSimulados);
      setCargandoInicial(false);
    }, 1500);

    return () => clearTimeout(temporizador);
  }, []);

  // 2. Nueva función: Se ejecuta automáticamente al llegar al final del scroll
  const manejarCargarMas = () => {
    // Si ya está cargando o la lista está vacía, no hace nada
    if (cargandoMas || elementos.length === 0) return;

    setCargandoMas(true);

    // Simulamos que el servidor nos trae 5 elementos adicionales después de 1.5 segundos
    setTimeout(() => {
      const longitudActual = elementos.length;
      const nuevosElementos = Array.from({ length: 5 }, (_, indice) => ({
        id: (longitudActual + indice).toString(),
        texto: `Elemento de Lista #${longitudActual + indice + 1} (Cargado por Scroll)`,
      }));

      setElementos([...elementos, ...nuevosElementos]); // Unimos los datos viejos con los nuevos
      setCargandoMas(false); // Apagamos el cargador inferior
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 5: Scroll Loading Activo</Text>

      {cargandoInicial ? (
        <View style={styles.contenedorCarga}>
          <ActivityIndicator size="large" color="#34495e" />
          <Text style={styles.textoCarga}>Cargando datos del taller...</Text>
        </View>
      ) : (
        <FlatList
          data={elementos}
          keyExtractor={item => item.id}
          nestedScrollEnabled={true}
          style={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.itemLista}>
              <Text style={styles.textoItem}>{item.texto}</Text>
            </View>
          )}
          
          // --- PROPIEDADES CLAVE PARA EL SCROLL LOADING ---
          // Detecta cuando el usuario está cerca de llegar al final (al 50% del último elemento)
          onEndReached={manejarCargarMas}
          onEndReachedThreshold={0.5}
          
          // Renderiza un spinner girando en el pie de la lista mientras trae nuevos datos
          ListFooterComponent={
            cargandoMas ? (
              <View style={styles.cargadorInferior}>
                <ActivityIndicator size="small" color="#2980b9" />
                <Text style={styles.textoCargaMas}>Cargando más elementos...</Text>
              </View>
            ) : null
          }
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
  lista: { maxHeight: 220 }, // Aumentamos un poquito la altura para mejor visualización
  itemLista: { 
    padding: 12, 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#eaeaea', 
    borderRadius: 6, 
    marginVertical: 4 
  },
  textoItem: { fontSize: 15, color: '#333' },
  // Estilos del nuevo cargador inferior
  cargadorInferior: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  textoCargaMas: {
    marginLeft: 8,
    color: '#2980b9',
    fontSize: 13,
    fontWeight: '500'
  }
});
