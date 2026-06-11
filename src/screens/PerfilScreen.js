import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView 
} from 'react-native';

export default function PerfilScreen() {
  // Estados para simular un formulario de perfil real
  const [nombre, setNombre] = useState('Daniela');
  const [correo, setCorreo] = useState('daniela@correo.com');
  const [telefono, setTelefono] = useState('1234567890');

  return (
    // 1. Agregamos KeyboardAvoidingView para que empuje la pantalla hacia arriba cuando el teclado se abra
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      {/* 2. ScrollView permite que el usuario baje o suba si el teclado ocupa mucho espacio */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        <View style={styles.centro}>
          <Text style={styles.texto}>Pantalla de Perfil de Usuario</Text>
          <Text style={styles.subtexto}>Esta vista está integrada dentro del Bottom Menu inferior.</Text>
          
          {/* Contenedor del Formulario */}
          <View style={styles.formulario}>
            
            <Text style={styles.label}>Nombre Completo:</Text>
            <TextInput 
              style={styles.input}
              value={nombre}
              onChangeText={setNombre}
              placeholder="Ingresa tu nombre"
            />

            <Text style={styles.label}>Correo Electrónico:</Text>
            <TextInput 
              style={styles.input}
              value={correo}
              onChangeText={setCorreo}
              keyboardType="email-address"
              placeholder="Ingresa tu correo"
            />

            <Text style={styles.label}>Teléfono:</Text>
            <TextInput 
              style={styles.input}
              value={telefono}
              onChangeText={setTelefono}
              keyboardType="phone-pad"
              placeholder="Ingresa tu teléfono"
            />

            {/* Botón de guardar para hacerlo interactivo */}
            <TouchableOpacity style={styles.boton} onPress={() => alert('Perfil Actualizado')}>
              <Text style={styles.textoBoton}>Guardar Cambios</Text>
            </TouchableOpacity>

          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#f0f3f4',
  },
  centro: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20 
  },
  texto: { fontSize: 20, fontWeight: 'bold', color: '#2c3e50' },
  subtexto: { fontSize: 14, color: '#7f8c8d', marginTop: 5, textAlign: 'center', marginBottom: 20 },
  
  formulario: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Sombra para Android
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 5,
    marginTop: 10
  },
  input: {
    width: '100%',
    height: 45,
    borderColor: '#bdc3c7',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fdfefe',
    fontSize: 16,
    color: '#2c3e50'
  },
  boton: {
    backgroundColor: '#3498db',
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  }
});