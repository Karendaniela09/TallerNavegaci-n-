import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

// Lista de opciones para mostrar en el menú desplegable
const datosOpciones = [
  { label: 'React Native (Móvil)', value: '1' },
  { label: 'Flutter (Móvil)', value: '2' },
  { label: 'SwiftUI (iOS Nativo)', value: '3' },
  { label: 'Kotlin (Android Nativo)', value: '4' },
];

export default function DropdownSeccion() {
  // Guardamos el OBJETO completo seleccionado para manejar bien el ID y mostrar el texto abajo
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 3: Dropdown Multiplataforma</Text>
      
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        // 1. Añadimos estilos específicos para la lista desplegable (Crucial para iOS)
        containerStyle={styles.dropdownContainer}
        activeColor="#e8f4f8" 
        data={datosOpciones}
        labelField="label"
        valueField="value"
        placeholder="Selecciona una tecnología..."
        // 2. Pasamos el .value ('1', '2', etc.) para que el componente funcione de forma nativa e ideal
        value={opcionSeleccionada?.value}
        onChange={item => {
          setOpcionSeleccionada(item); // Guardamos el objeto completo elegido
        }}
      />

      {/* Bloque para visualizar el valor seleccionado de forma dinámica */}
      <View style={styles.contenedorResultado}>
        <Text style={styles.textoResultado}>
          Selección: <Text style={styles.valor}>{opcionSeleccionada ? opcionSeleccionada.label : 'Ninguna todavía'}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  dropdown: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    // Sombras ligeras para el botón en iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  // 3. Estilos de la lista flotante para asegurar compatibilidad total en iOS y Android
  dropdownContainer: {
    borderRadius: 8,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    // Sombras marcadas para que la lista flote correctamente sobre otros componentes en iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4, 
  },
  placeholderStyle: { fontSize: 16, color: '#888' },
  selectedTextStyle: { fontSize: 16, color: '#333' },
  contenedorResultado: { marginTop: 12, alignItems: 'center' },
  textoResultado: { fontSize: 15, color: '#555' },
  valor: { fontWeight: 'bold', color: '#2980b9' }
});
