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
  bienvenida: {
    color: '#334155',
    fontSize: 17,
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

const ITEMS = [
  { titulo: 'Oferta académica', texto: 'Bachillerato en ciencias y técnico.', fondo: '#1D4ED8' },
  { titulo: 'Horarios', texto: 'Entramos a las 7:00 y salimos a la 1:30.', fondo: '#0F766E' },
  { titulo: 'Contacto', texto: 'Escríbenos a secretaria@institucion.edu', fondo: '#334155' },
];

export default function App() {
  return (
    <View style={ESTILOS.contenedor}>
      <Text style={ESTILOS.titulo}>Técnico Salesiano</Text>
      <Text style={ESTILOS.bienvenida}>Bienvenidos, qué bueno tenerlos por acá</Text>
      {ITEMS.map((item) => (
        <Pressable
          key={item.titulo}
          onPress={() => Alert.alert(item.titulo, item.texto)}
          style={[ESTILOS.boton, { backgroundColor: item.fondo }]}
        >
          <Text style={ESTILOS.botonTexto}>{item.titulo}</Text>
        </Pressable>
      ))}
    </View>
  );
}