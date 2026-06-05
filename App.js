import 'react-native-gesture-handler'; // IMPORTANTE: Debe ir estrictamente en la primera línea
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importamos las 4 pantallas que acabas de programar
import HomeScreen from './src/screens/HomeScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import ConfiguracionScreen from './src/screens/ConfiguracionScreen';
import DetalleScreen from './src/screens/DetalleScreen';

// Creamos los tres tipos de navegadores requeridos por el taller
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

/**
 * 1. NAVEGACIÓN STACK
 * Permite la transición de "ir hacia adelante" a Detalles y "retornar" a Inicio de forma nativa.
 */
function StackNavegacion() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Inicio" 
        component={HomeScreen} 
        options={{ headerShown: false }} // Ocultamos el encabezado doble
      />
      <Stack.Screen 
        name="Detalle" 
        component={DetalleScreen} 
        options={{ title: 'Detalles del Proyecto' }}
      />
    </Stack.Navigator>
  );
}

/**
 * 2. NAVEGACIÓN BOTTOM TABS (Menú Inferior)
 * Agrupa la pila del Home (Stack) y la pantalla fija de Perfil.
 */
function BottomTabsNavegacion() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="MenuHome" component={StackNavegacion} options={{ title: 'Inicio' }} />
      <Tab.Screen name="MenuPerfil" component={PerfilScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

/**
 * 3. NAVEGACIÓN DRAWER LAYOUT (Menú Lateral General)
 * Es la raíz de la app. Envuelve las pestañas inferiores y la pantalla de Configuración.
 */
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="AplicacionPrincipal">
        <Drawer.Screen 
          name="AplicacionPrincipal" 
          component={BottomTabsNavegacion} 
          options={{ title: 'Panel de Control' }} 
        />
        <Drawer.Screen 
          name="Configuracion" 
          component={ConfiguracionScreen} 
          options={{ title: 'Configuración de App' }} 
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}