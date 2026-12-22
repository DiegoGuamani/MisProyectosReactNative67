import { View, Text, Pressable, Alert } from 'react-native';

const ESTILOS = {
  contenedor: {
    flex: 1,
    justifyContent: 'center' as const,
    padding: 20,
    gap: 10,
    backgroundColor: '#F3F4F6',
  },
  titulo: {
    color: '#0F172A',
    fontSize: 28,
    fontFamily: 'serif',
    fontWeight: 'bold' as const,
    textAlign: 'center' as const,
  },
  nombre: {
    color: '#475569',
    fontSize: 18,
    fontFamily: 'sans-serif',
    textAlign: 'center' as const,
    marginBottom: 14,
  },
  boton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center' as const,
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'sans-serif',
    fontWeight: '600' as const,
  },
};

const SECCIONES = [
  { etiqueta: 'Clases', alerta: 'Hoy toca mate a las 8 y redes a las 10.', fondo: '#2563EB' },
  { etiqueta: 'Actividades', alerta: 'Avanzar el informe y revisar apuntes.', fondo: '#7C3AED' },
  { etiqueta: 'Recordatorios', alerta: 'Llevar el cargador y no olvidar el almuerzo.', fondo: '#059669' },
];

export default function App() {
  return (
    <View style={ESTILOS.contenedor}>
      <Text style={ESTILOS.titulo}>Mi agenda</Text>
      <Text style={ESTILOS.nombre}>Nicolás Bravo</Text>
      {SECCIONES.map((sec) => (
        <Pressable
          key={sec.etiqueta}
          onPress={() => Alert.alert(sec.etiqueta, sec.alerta)}
          style={[ESTILOS.boton, { backgroundColor: sec.fondo }]}
        >
          <Text style={ESTILOS.botonTexto}>{sec.etiqueta}</Text>
        </Pressable>
      ))}
    </View>
  );
}