import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { createAlbumUseCase } from '../../application/di';

export default function AgregarAlbumScreen() {
    const [nombre, setNombre] = useState('');
    const [artista, setArtista] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagenUri, setImagenUri] = useState('');
    const [canciones, setCanciones] = useState<string[]>(['']);
    const [guardando, setGuardando] = useState(false);

    const router = useRouter();

    const seleccionarImagen = async () => {
        const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permiso.granted) {
            Alert.alert('Permiso requerido', 'Necesitas dar acceso a la galería para elegir la portada.');
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!resultado.canceled && resultado.assets.length > 0) {
            setImagenUri(resultado.assets[0].uri);
        }
    };

    const agregarCampoCancion = () => {
        setCanciones([...canciones, '']);
    };

    const actualizarCancion = (texto: string, index: number) => {
        const copia = [...canciones];
        copia[index] = texto;
        setCanciones(copia);
    };

    const eliminarCancion = (index: number) => {
        if (canciones.length === 1) {
            setCanciones(['']);
            return;
        }
        setCanciones(canciones.filter((_, i) => i !== index));
    };

    const handleGuardar = async () => {
        try {
            setGuardando(true);
            await createAlbumUseCase.execute({
                nombre,
                artista,
                descripcion,
                imagenUri,
                canciones,
            });

            setNombre('');
            setArtista('');
            setDescripcion('');
            setImagenUri('');
            setCanciones(['']);

            Alert.alert('Éxito', 'El álbum se publicó correctamente.');
            router.replace('/');
        } catch (error: any) {
            Alert.alert('Atención', error.message || 'Ocurrió un error al guardar el álbum.');
        } finally {
            setGuardando(false);
        }
    };

    const totalCancionesValidas = canciones.filter((c) => c.trim().length > 0).length;

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <TouchableOpacity style={styles.imagePicker} onPress={seleccionarImagen}>
                {imagenUri ? (
                    <Image source={{ uri: imagenUri }} style={styles.previewImage} />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Ionicons name="image-outline" size={40} color="#888" />
                        <Text style={styles.imageText}>Tocar para elegir portada</Text>
                    </View>
                )}
            </TouchableOpacity>

            <Text style={styles.label}>Nombre del álbum *</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej. Nata Montana"
                placeholderTextColor="#666"
                value={nombre}
                onChangeText={setNombre}
            />

            <Text style={styles.label}>Artista *</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej. Natanael Cano"
                placeholderTextColor="#666"
                value={artista}
                onChangeText={setArtista}
            />

            <Text style={styles.label}>Descripción</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Escribe una breve reseña o contexto del disco..."
                placeholderTextColor="#666"
                value={descripcion}
                onChangeText={setDescripcion}
                multiline
                numberOfLines={3}
            />

            <View style={styles.tracksHeader}>
                <Text style={styles.label}>
                    Canciones ({totalCancionesValidas} {totalCancionesValidas === 1 ? 'agregada' : 'agregadas'})
                </Text>
                <TouchableOpacity style={styles.addTrackBtn} onPress={agregarCampoCancion}>
                    <Ionicons name="add" size={18} color="#000" />
                    <Text style={styles.addTrackText}>Añadir pista</Text>
                </TouchableOpacity>
            </View>

            {canciones.map((cancion, index) => (
                <View key={index} style={styles.trackRow}>
                    <Text style={styles.trackNumber}>{index + 1}.</Text>
                    <TextInput
                        style={[styles.input, styles.trackInput]}
                        placeholder={`Nombre de la canción ${index + 1}`}
                        placeholderTextColor="#666"
                        value={cancion}
                        onChangeText={(texto) => actualizarCancion(texto, index)}
                    />
                    <TouchableOpacity onPress={() => eliminarCancion(index)} style={styles.deleteBtn}>
                        <Ionicons name="trash-outline" size={20} color="#ff5252" />
                    </TouchableOpacity>
                </View>
            ))}

            <TouchableOpacity
                style={[styles.submitBtn, guardando && styles.submitBtnDisabled]}
                onPress={handleGuardar}
                disabled={guardando}
            >
                {guardando ? (
                    <ActivityIndicator color="#000" />
                ) : (
                    <Text style={styles.submitBtnText}>Publicar Álbum</Text>
                )}
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    content: { padding: 20, paddingBottom: 40 },
    imagePicker: {
        width: 160,
        height: 160,
        borderRadius: 12,
        backgroundColor: '#1E1E1E',
        alignSelf: 'center',
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#333',
    },
    previewImage: { width: '100%', height: '100%' },
    imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 10 },
    imageText: { color: '#888', fontSize: 12, textAlign: 'center', marginTop: 8 },
    label: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: 12 },
    input: {
        backgroundColor: '#1E1E1E',
        color: '#fff',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#2C2C2C',
    },
    textArea: { height: 80, textAlignVertical: 'top' },
    tracksHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 8,
    },
    addTrackBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1DB954',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    addTrackText: { color: '#000', fontWeight: 'bold', fontSize: 13, marginLeft: 4 },
    trackRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    trackNumber: { color: '#888', width: 26, fontSize: 14, fontWeight: 'bold' },
    trackInput: { flex: 1, marginBottom: 0 },
    deleteBtn: { padding: 10, marginLeft: 4 },
    submitBtn: {
        backgroundColor: '#1DB954',
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 24,
    },
    submitBtnDisabled: { opacity: 0.6 },
    submitBtnText: { color: '#000', fontSize: 16, fontWeight: 'bold' },
});