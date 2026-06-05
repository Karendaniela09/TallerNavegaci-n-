import React from 'react';
import { ScrollView, StyleSheet, Text, Button, View } from 'react-native';

// Importamos tus 5 componentes interactivos
import BotonesSeccion from '../components/BotonesSeccion';
import ModalSeccion from '../components/ModalSeccion';
import DropdownSeccion from '../components/DropdownSeccion';
import CalculadoraSeccion from '../components/CalculadoraSeccion';
import ScrollLoadingSeccion from '../components/ScrollLoadingSeccion';

export default function HomeScreen({ navigation }) {
  // Obtenemos la fecha actual
  const fechaHoy = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'short' 
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      {/* SECCIÓN DE BIENVENIDA */}
      <View style={styles.welcomeCard}>
        <View style={styles.welcomeHeader}>
          <View>
            <Text style={styles.greetingText}>¡Hola, Daniela! </Text>
            <Text style={styles.dateText}>{fechaHoy}</Text>
          </View>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarLetter}>D</Text>
          </View>
        </View>
        <Text style={styles.subtitleText}>Bienvenida a tu panel de control del proyecto móvil.</Text>
      </View>

      {/* BOTÓN DE ACCESO A DETALLES */}
      <View style={styles.contenedorBotonNavigation}>
        <Button 
          title=" Ver Detalles del Proyecto" 
          color="#6366f1" 
          onPress={() => navigation.navigate('Detalle')} 
        />
      </View>

      {/* CONTENEDORES MODULARES (CARDS) */}
      <Text style={styles.sectionTitle}>1. Interacción Básica</Text>
      <View style={styles.card}>
        <BotonesSeccion />
      </View>

      <Text style={styles.sectionTitle}>2. Ventanas Emergentes</Text>
      <View style={styles.card}>
        <ModalSeccion />
      </View>

      <Text style={styles.sectionTitle}>3. Selectores Multiplataforma</Text>
      <View style={styles.card}>
        <DropdownSeccion />
      </View>

      <Text style={styles.sectionTitle}>4. Herramientas de Cálculo</Text>
      <View style={styles.card}>
        <CalculadoraSeccion />
      </View>

      <Text style={styles.sectionTitle}>5. Optimización de Datos</Text>
      <View style={styles.card}>
        <ScrollLoadingSeccion />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Fondo general color HUESO (un blanco cálido, suave y elegante)
  container: { 
    flex: 1, 
    backgroundColor: '#f5f4f0', 
    paddingHorizontal: 16 
  },
  
  // Tarjeta de Bienvenida con el color AZUL AGUA MARINA
  welcomeCard: {
    backgroundColor: '#0ea5e9', // Azul agua marina / Cyan vibrante y moderno
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    marginBottom: 15,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  greetingText: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#ffffff' 
  },
  dateText: { 
    fontSize: 12, 
    color: '#e0f2fe', // Blanco azulado suave para que contraste lindo
    textTransform: 'capitalize',
    marginTop: 2
  },
  avatarPlaceholder: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#ffffff', // Fondo blanco para el avatar para que resalte
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarLetter: {
    color: '#0ea5e9', // Letra en agua marina
    fontWeight: 'bold',
    fontSize: 18
  },
  subtitleText: { 
    fontSize: 14, 
    color: '#f0f9ff', 
    lineHeight: 20 
  },

  // Botón de navegación (Combina con el estilo agua marina)
  contenedorBotonNavigation: {
    marginBottom: 25,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },

  // Títulos de cada bloque (Un gris oscuro azulado que combina con el agua marina)
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 10
  },

  // Tarjetas blancas impecables sobre el fondo color hueso
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#e2e8f0', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  }
});