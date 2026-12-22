import { View, Text, Pressable, Alert } from 'react-native';

const ESTILOS = {
  contenedor: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
    gap: 16,
    backgroundColor: '#FFFFFF',
  },
  mensaje: {
    color: '#1F2937',
    fontSize: 20,
    fontFamily: 'sans-serif',
    textAlign: 'center' as const,
  },
  boton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'monospace',
    fontWeight: 'bold' as const,
  },
};

export default function App() {
  return (
    <View style={ESTILOS.contenedor}>
      <Text style={ESTILOS.mensaje}>Presiona el botón para recibir un saludo</Text>
      <Pressable
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
        style={ESTILOS.boton}
      >
        <Text style={ESTILOS.botonTexto}>SALUDAR</Text>
      </Pressable>
    </View>
  );
}