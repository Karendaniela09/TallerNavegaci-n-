import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function DetalleScreen({ navigation }) {
  return (
    <View style={styles.centro}>
      <Text style={styles.texto}>Pantalla de Detalles (Stack Navigation)</Text>
      <Text style={styles.subtexto}>Aquí demostramos el retorno nativo entre vistas.</Text>
      
      {/* Botón para regresar programáticamente a la vista anterior */}
      <View style={styles.contenedorBoton}>
        <Button title="Volver al Inicio" color="#e67e22" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fdf2e9' },
  texto: { fontSize: 18, fontWeight: 'bold', color: '#d35400' },
  subtexto: { fontSize: 14, color: '#7f8c8d', marginTop: 5, marginBottom: 20 },
  contenedorBoton: { width: 180, borderRadius: 6, overflow: 'hidden' }
});