import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ConfiguracionScreen() {
  return (
    <View style={styles.centro}>
      <Text style={styles.texto}>Pantalla de Configuración</Text>
      <Text style={styles.subtexto}>Esta vista está integrada de forma independiente en el Drawer Layout (menú lateral).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ebeef0' },
  texto: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50' },
  subtexto: { fontSize: 14, color: '#7f8c8d', marginTop: 5 }
});