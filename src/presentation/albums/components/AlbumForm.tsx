import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Album, CreateAlbumInput } from '@/domain/entities/Album';
import { COLORS } from '@/presentation/theme';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';

interface AlbumFormProps {
    initialAlbum?: Album;
    submitting: boolean;
    submitLabel: string;
    onSubmit: (input: CreateAlbumInput) => void;
}

export function AlbumForm({ initialAlbum, submitting, submitLabel, onSubmit }: AlbumFormProps) {
    const [nombre, setNombre] = useState(initialAlbum?.nombre ?? '');
    const [artista, setArtista] = useState(initialAlbum?.artista ?? '');
    const [descripcion, setDescripcion] = useState(initialAlbum?.descripcion ?? '');
    const [imagenUri, setImagenUri] = useState('');
    const [canciones, setCanciones] = useState(initialAlbum?.canciones.length ? initialAlbum.canciones : ['']);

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

    const actualizarCancion = (texto: string, index: number) => {
        setCanciones((current) => current.map((song, i) => i === index ? texto : song));
    };

    const eliminarCancion = (index: number) => {
        setCanciones((current) => current.length === 1
            ? ['']
            : current.filter((_, i) => i !== index));
    };

    const totalCanciones = canciones.filter((song) => song.trim()).length;
    const imagenPreview = imagenUri || initialAlbum?.imagenUrl;

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <TouchableOpacity style={styles.imagePicker} onPress={() => { void seleccionarImagen(); }}>
                {imagenPreview ? (
                    <Image source={{ uri: imagenPreview }} style={styles.previewImage} />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Ionicons name="image-outline" size={40} color={COLORS.textMuted} />
                        <Text style={styles.imageText}>Tocar para elegir portada</Text>
                    </View>
                )}
                {initialAlbum?.imagenUrl ? (
                    <View style={styles.changeImageHint}>
                        <Ionicons name="camera-outline" size={16} color={COLORS.text} />
                        <Text style={styles.changeImageText}>Cambiar portada</Text>
                    </View>
                ) : null}
            </TouchableOpacity>

            <Text style={styles.label}>Nombre del álbum *</Text>
            <TextInput style={styles.input} placeholder="Ej. Nata Montana" placeholderTextColor={COLORS.textSubtle} value={nombre} onChangeText={setNombre} />

            <Text style={styles.label}>Artista *</Text>
            <TextInput style={styles.input} placeholder="Ej. Natanael Cano" placeholderTextColor={COLORS.textSubtle} value={artista} onChangeText={setArtista} />

            <Text style={styles.label}>Descripción</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Escribe una breve reseña o contexto del disco..."
                placeholderTextColor={COLORS.textSubtle}
                value={descripcion}
                onChangeText={setDescripcion}
                multiline
                numberOfLines={3}
            />

            <View style={styles.tracksHeader}>
                <Text style={styles.label}>
                    Canciones ({totalCanciones} {totalCanciones === 1 ? 'agregada' : 'agregadas'})
                </Text>
                <TouchableOpacity style={styles.addTrackButton} onPress={() => setCanciones((current) => [...current, ''])}>
                    <Ionicons name="add" size={18} color={COLORS.background} />
                    <Text style={styles.addTrackText}>Añadir pista</Text>
                </TouchableOpacity>
            </View>

            {canciones.map((cancion, index) => (
                <View key={index} style={styles.trackRow}>
                    <Text style={styles.trackNumber}>{index + 1}.</Text>
                    <TextInput
                        style={[styles.input, styles.trackInput]}
                        placeholder={`Nombre de la canción ${index + 1}`}
                        placeholderTextColor={COLORS.textSubtle}
                        value={cancion}
                        onChangeText={(text) => actualizarCancion(text, index)}
                    />
                    <TouchableOpacity onPress={() => eliminarCancion(index)} style={styles.deleteButton} accessibilityLabel={`Eliminar canción ${index + 1}`}>
                        <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                    </TouchableOpacity>
                </View>
            ))}

            <TouchableOpacity
                style={[styles.submitButton, submitting && styles.disabledButton]}
                onPress={() => onSubmit({ nombre, artista, descripcion, imagenUri, canciones })}
                disabled={submitting}
            >
                {submitting ? (
                    <ActivityIndicator color={COLORS.background} />
                ) : (
                    <Text style={styles.submitText}>{submitLabel}</Text>
                )}
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    content: { padding: 20, paddingBottom: 40 },
    imagePicker: {
        width: 160,
        height: 160,
        borderRadius: 12,
        backgroundColor: COLORS.surface,
        alignSelf: 'center',
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    previewImage: { width: '100%', height: '100%' },
    imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 10 },
    imageText: { color: COLORS.textMuted, fontSize: 12, textAlign: 'center', marginTop: 8 },
    changeImageHint: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.65)', paddingVertical: 8 },
    changeImageText: { color: COLORS.text, fontSize: 12, marginLeft: 5 },
    label: { color: COLORS.text, fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: 12 },
    input: { backgroundColor: COLORS.surface, color: COLORS.text, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, borderWidth: 1, borderColor: '#2C2C2C' },
    textArea: { height: 80, textAlignVertical: 'top' },
    tracksHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 8 },
    addTrackButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.accent, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    addTrackText: { color: COLORS.background, fontWeight: 'bold', fontSize: 13, marginLeft: 4 },
    trackRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    trackNumber: { color: COLORS.textMuted, width: 26, fontSize: 14, fontWeight: 'bold' },
    trackInput: { flex: 1, marginBottom: 0 },
    deleteButton: { padding: 10, marginLeft: 4 },
    submitButton: { backgroundColor: COLORS.accent, borderRadius: 10, paddingVertical: 15, alignItems: 'center', marginTop: 24 },
    disabledButton: { opacity: 0.6 },
    submitText: { color: COLORS.background, fontSize: 16, fontWeight: 'bold' },
});
