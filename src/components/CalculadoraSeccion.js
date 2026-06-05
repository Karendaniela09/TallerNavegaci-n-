import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function CalculadoraSeccion() {
  // Estados para almacenar las entradas del usuario y el resultado matemático
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState('0');

  // Función encargada de validar y procesar la operación aritmética
  const realizarOperacion = (operador) => {
    const val1 = parseFloat(numero1);
    const val2 = parseFloat(numero2);

    // Validación básica: Verificar si los campos contienen números válidos
    if (isNaN(val1) || isNaN(val2)) {
      setResultado('Error: Ingrese números válidos');
      return;
    }

    // Estructura de control para ejecutar la operación solicitada
    switch (operador) {
      case '+':
        setResultado((val1 + val2).toString());
        break;
      case '-':
        setResultado((val1 - val2).toString());
        break;
      case '*':
        setResultado((val1 * val2).toString());
        break;
      case '/':
        // Validación crítica: Prevenir la división indeterminada por cero
        if (val2 === 0) {
          setResultado('No se puede dividir entre 0');
        } else {
          setResultado((val1 / val2).toString());
        }
        break;
      default:
        setResultado('0');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 4: Calculadora Básica</Text>

      {/* Inputs para la captura numérica con teclado optimizado */}
      <TextInput
        style={styles.input}
        placeholder="Ingrese el primer número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />

      <TextInput
        style={styles.input}
        placeholder="Ingrese el segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      {/* Fila de botones para accionar los eventos matemáticos */}
      <View style={styles.filaBotones}>
        <TouchableOpacity style={styles.botonOp} onPress={() => realizarOperacion('+')}>
          <Text style={styles.textoOp}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonOp} onPress={() => realizarOperacion('-')}>
          <Text style={styles.textoOp}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonOp} onPress={() => realizarOperacion('*')}>
          <Text style={styles.textoOp}>×</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonOp} onPress={() => realizarOperacion('/')}>
          <Text style={styles.textoOp}>÷</Text>
        </TouchableOpacity>
      </View>

      {/* Vista del resultado dinámico */}
      <View style={styles.contenedorResultado}>
        <Text style={styles.labelResultado}>Resultado:</Text>
        <Text style={styles.textoResultado}>{resultado}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
    fontSize: 16
  },
  filaBotones: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 12 },
  botonOp: { backgroundColor: '#f39c12', width: 55, height: 45, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
  textoOp: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  contenedorResultado: { marginTop: 10, alignItems: 'center' },
  labelResultado: { fontSize: 14, color: '#777' },
  textoResultado: { fontSize: 18, fontWeight: 'bold', color: '#27ae60', marginTop: 2 }
});
