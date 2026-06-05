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
  // Estado para almacenar cuál opción seleccionó el usuario
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 3: Dropdown Multiplataforma</Text>
      
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        data={datosOpciones}
        labelField="label"
        valueField="value"
        placeholder="Selecciona una tecnología..."
        value={seleccionado}
        onChange={item => {
          setSeleccionado(item.label); // Guardamos el texto seleccionado
        }}
      />

      {/* Bloque para visualizar el valor seleccionado de forma dinámica */}
      <View style={styles.contenedorResultado}>
        <Text style={styles.textoResultado}>
          Selección: <Text style={styles.valor}>{seleccionado || 'Ninguna todavía'}</Text>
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
  },
  placeholderStyle: { fontSize: 16, color: '#888' },
  selectedTextStyle: { fontSize: 16, color: '#333' },
  contenedorResultado: { marginTop: 12, alignItems: 'center' },
  textoResultado: { fontSize: 15, color: '#555' },
  valor: { fontWeight: 'bold', color: '#2980b9' }
});
