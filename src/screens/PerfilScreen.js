import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.centro}>
      <Text style={styles.texto}>Pantalla de Perfil de Usuario</Text>
      <Text style={styles.subtexto}>Esta vista está integrada dentro del Bottom Menu inferior.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f3f4' },
  texto: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50' },
  subtexto: { fontSize: 14, color: '#7f8c8d', marginTop: 5 }
});