import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, Modal } from 'react-native';

export default function ModalSeccion() {
  // Estado de tipo booleano para controlar si el modal se muestra (true) o se oculta (false)
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Parte 2: Dialog o Modal</Text>
      
      {/* Botón principal para activar la apertura del modal */}
      <Button 
        title="Abrir Información" 
        color="#9b59b6" 
        onPress={() => setModalVisible(true)} 
      />

      {/* Componente nativo Modal */}
      <Modal 
        visible={modalVisible} 
        animationType="slide" 
        transparent={true}
        onRequestClose={() => setModalVisible(false)} // Requisito para botón atrás físico en Android
      >
        <View style={styles.centroModal}>
          <View style={styles.contenidoModal}>
            <Text style={styles.tituloModal}>Mensaje Informativo</Text>
            <Text style={styles.textoModal}>
              Este es un Modal/Dialog completamente funcional y compatible con Android y iOS.
            </Text>
            
            {/* Botón interno para cerrar la ventana emergente */}
            <Button 
              title="Cerrar Ventana" 
              color="#e74c3c" 
              onPress={() => setModalVisible(false)} 
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  centroModal: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  contenidoModal: { width: 310, padding: 22, backgroundColor: 'white', borderRadius: 12, alignItems: 'center', elevation: 5 },
  tituloModal: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#2c3e50' },
  textoModal: { textAlign: 'center', marginBottom: 20, color: '#555', lineHeight: 20 }
});