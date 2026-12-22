import { View, Text } from 'react-native';

const ESTILOS = {
  contenedor: {
    flex: 1,
    justifyContent: 'center' as const,
    padding: 20,
    gap: 8,
    backgroundColor: '#F3F4F6',
  },
  titulo: {
    color: '#1D4ED8',
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: 'bold' as const,
    marginBottom: 6,
  },
  dato: {
    color: '#111827',
    fontSize: 17,
    fontFamily: 'sans-serif',
  },
};

const PERFIL = [
  'Nombre: Ana Pérez',
  'Curso: Segundo BGU',
  'Especialidad: Desarrollo de Software',
];

export default function App() {
  return (
    <View style={ESTILOS.contenedor}>
      <Text style={ESTILOS.titulo}>MI PERFIL</Text>
      {PERFIL.map((linea) => (
        <Text key={linea} style={ESTILOS.dato}>
          {linea}
        </Text>
      ))}
    </View>
  );
}