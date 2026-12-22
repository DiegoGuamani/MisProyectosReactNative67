import { View, Text, Pressable, Alert } from 'react-native';

const ESTILOS = {
  contenedor: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
    gap: 12,
    backgroundColor: '#F9FAFB',
  },
  titulo: {
    color: '#1E40AF',
    fontSize: 30,
    fontFamily: 'serif',
    fontWeight: 'bold' as const,
  },
  subtitulo: {
    color: '#4B5563',
    fontSize: 18,
    fontFamily: 'sans-serif',
    marginBottom: 12,
  },
  boton: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: 'center' as const,
    width: '100%' as const,
    maxWidth: 300,
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'sans-serif',
    fontWeight: '600' as const,
  },
};

const OPCIONES = [
  { label: 'Mis cursos', titulo: 'Cursos', texto: 'Aquí estarán tus cursos', fondo: '#2563EB' },
  { label: 'Tareas', titulo: 'Tareas', texto: 'Aquí estarán tus tareas', fondo: '#0284C7' },
  { label: 'Perfil', titulo: 'Perfil', texto: 'Aquí estará tu perfil', fondo: '#1D4ED8' },
];

export default function App() {
  return (
    <View style={ESTILOS.contenedor}>
      <Text style={ESTILOS.titulo}>EDUAPP</Text>
      <Text style={ESTILOS.subtitulo}>Menú principal</Text>
      {OPCIONES.map((op) => (
        <Pressable
          key={op.label}
          onPress={() => Alert.alert(op.titulo, op.texto)}
          style={[ESTILOS.boton, { backgroundColor: op.fondo }]}
        >
          <Text style={ESTILOS.botonTexto}>{op.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}