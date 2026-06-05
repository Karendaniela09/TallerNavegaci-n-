import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function BotonesSeccion() {
  // Estado para cambiar el texto de forma dinámica en la pantalla
  const [mensaje, setMensaje] = useState('Presiona un botón');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 1: Uso de Botones</Text>
      <Text style={styles.mensaje}>{mensaje}</Text>
      
      {/* Fila con los 3 botones personalizados requeridos */}
      <View style={styles.row}>
        <TouchableOpacity 
          style={[styles.boton, { backgroundColor: '#3498db' }]} 
          onPress={() => setMensaje('¡Botón Azul Presionado!')}
        >
          <Text style={styles.textoBoton}>Opción A</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.boton, { backgroundColor: '#2ecc71' }]} 
          onPress={() => setMensaje('¡Botón Verde Presionado!')}
        >
          <Text style={styles.textoBoton}>Opción B</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.boton, { backgroundColor: '#e74c3c' }]} 
          onPress={() => setMensaje('¡Botón Rojo Presionado!')}
        >
          <Text style={styles.textoBoton}>Opción C</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  mensaje: { fontSize: 16, color: '#555', marginBottom: 15, textAlign: 'center', fontWeight: '500' },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  boton: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8 },
  textoBoton: { color: '#fff', fontWeight: 'bold' }
});
