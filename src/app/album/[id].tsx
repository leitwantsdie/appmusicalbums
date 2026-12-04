import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { addComentarioUseCase, getAlbumDetailUseCase } from '../../application/di';
import { Album } from '../../domain/entities/Album';
import { Comentario } from '../../domain/entities/Comentario';

export default function AlbumDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [album, setAlbum] = useState<Album | null>(null);
    const [comentarios, setComentarios] = useState<Comentario[]>([]);
    const [promedio, setPromedio] = useState<number>(0);
    const [loading, setLoading] = useState(true);

    const [modalVisible, setModalVisible] = useState(false);
    const [autor, setAutor] = useState('');
    const [calificacion, setCalificacion] = useState(5);
    const [contenido, setContenido] = useState('');
    const [enviando, setEnviando] = useState(false);

    const cargarDetalle = async () => {
        if (!id) return;
        try {
            const resultado = await getAlbumDetailUseCase.execute(id);
            setAlbum(resultado.album);
            setComentarios(resultado.comentarios);
            setPromedio(resultado.promedioCalificacion);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'No se pudo cargar el álbum.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarDetalle();
    }, [id]);

    const handleEnviarComentario = async () => {
        if (!id) return;
        try {
            setEnviando(true);
            await addComentarioUseCase.execute({
                albumId: id,
                autor,
                calificacion,
                contenido,
            });

            setAutor('');
            setCalificacion(5);
            setContenido('');
            setModalVisible(false);

            await cargarDetalle();
        } catch (error: any) {
            Alert.alert('Atención', error.message || 'No se pudo guardar tu comentario.');
        } finally {
            setEnviando(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1DB954" />
            </View>
        );
    }

    if (!album) {
        return (
            <View style={styles.center}>
                <Text style={{ color: '#fff' }}>Álbum no encontrado.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    {album.imagenUrl ? (
                        <Image source={{ uri: album.imagenUrl }} style={styles.cover} />
                    ) : (
                        <View style={[styles.cover, styles.placeholderCover]}>
                            <Ionicons name="disc" size={50} color="#666" />
                        </View>
                    )}
                    <Text style={styles.title}>{album.nombre}</Text>
                    <Text style={styles.artist}>{album.artista}</Text>

                    <View style={styles.ratingBadge}>
                        <Ionicons name="star" size={18} color="#FFD700" />
                        <Text style={styles.ratingText}>
                            {promedio > 0 ? `${promedio} / 5` : 'Sin calificaciones'} ({comentarios.length})
                        </Text>
                    </View>
                </View>

                {album.descripcion ? (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Descripción</Text>
                        <Text style={styles.description}>{album.descripcion}</Text>
                    </View>
                ) : null}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Canciones ({album.totalCanciones})</Text>
                    {album.canciones.map((cancion, idx) => (
                        <View key={idx} style={styles.trackItem}>
                            <Text style={styles.trackIndex}>{idx + 1}</Text>
                            <Text style={styles.trackName}>{cancion}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.section}>
                    <View style={styles.commentsHeader}>
                        <Text style={styles.sectionTitle}>Reseñas y Comentarios</Text>
                        <TouchableOpacity style={styles.rateBtn} onPress={() => setModalVisible(true)}>
                            <Ionicons name="chatbubble-ellipses-outline" size={16} color="#000" />
                            <Text style={styles.rateBtnText}>Calificar</Text>
                        </TouchableOpacity>
                    </View>

                    {comentarios.length === 0 ? (
                        <Text style={styles.noComments}>Sé el primero en calificar este álbum.</Text>
                    ) : (
                        comentarios.map((com) => (
                            <View key={com.id} style={styles.commentCard}>
                                <View style={styles.commentTop}>
                                    <Text style={styles.commentAuthor}>{com.autor}</Text>
                                    <View style={styles.starsRow}>
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Ionicons
                                                key={star}
                                                name={star <= com.calificacion ? 'star' : 'star-outline'}
                                                size={14}
                                                color="#FFD700"
                                            />
                                        ))}
                                    </View>
                                </View>
                                <Text style={styles.commentBody}>{com.contenido}</Text>
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>

            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Calificar Álbum</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Ionicons name="close" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalLabel}>Tu puntuación:</Text>
                        <View style={styles.starSelector}>
                            {[1, 2, 3, 4, 5].map((num) => (
                                <TouchableOpacity key={num} onPress={() => setCalificacion(num)}>
                                    <Ionicons
                                        name={num <= calificacion ? 'star' : 'star-outline'}
                                        size={36}
                                        color="#FFD700"
                                    />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.modalLabel}>Tu nombre (opcional):</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Ej. Carlos (o déjalo vacío para Anónimo)"
                            placeholderTextColor="#666"
                            value={autor}
                            onChangeText={setAutor}
                        />

                        <Text style={styles.modalLabel}>Comentario *:</Text>
                        <TextInput
                            style={[styles.modalInput, styles.modalTextArea]}
                            placeholder="¿Qué te pareció este álbum?"
                            placeholderTextColor="#666"
                            value={contenido}
                            onChangeText={setContenido}
                            multiline
                            numberOfLines={3}
                        />

                        <TouchableOpacity
                            style={styles.modalSubmitBtn}
                            onPress={handleEnviarComentario}
                            disabled={enviando}
                        >
                            {enviando ? (
                                <ActivityIndicator color="#000" />
                            ) : (
                                <Text style={styles.modalSubmitText}>Publicar Reseña</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
    scrollContent: { padding: 20, paddingBottom: 40 },
    header: { alignItems: 'center', marginBottom: 24 },
    cover: { width: 180, height: 180, borderRadius: 14, marginBottom: 14 },
    placeholderCover: { backgroundColor: '#222', justifyContent: 'center', alignItems: 'center' },
    title: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
    artist: { color: '#B3B3B3', fontSize: 16, marginTop: 4 },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 12,
    },
    ratingText: { color: '#fff', fontWeight: 'bold', marginLeft: 6, fontSize: 14 },
    section: { marginBottom: 24 },
    sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    description: { color: '#CCCCCC', fontSize: 14, lineHeight: 20 },
    trackItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    trackIndex: { color: '#1DB954', width: 28, fontWeight: 'bold', fontSize: 14 },
    trackName: { color: '#fff', fontSize: 15, flex: 1 },
    commentsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    rateBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1DB954',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    rateBtnText: { color: '#000', fontWeight: 'bold', marginLeft: 6, fontSize: 13 },
    noComments: { color: '#777', fontStyle: 'italic', textAlign: 'center', marginTop: 10 },
    commentCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
    },
    commentTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    commentAuthor: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
    starsRow: { flexDirection: 'row', gap: 2 },
    commentBody: { color: '#DDD', fontSize: 14, lineHeight: 19 },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.75)',
        justifyContent: 'flex-end',
    },
    modalBox: {
        backgroundColor: '#1E1E1E',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    modalLabel: { color: '#CCC', fontSize: 14, marginBottom: 8, marginTop: 10 },
    starSelector: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 8 },
    modalInput: {
        backgroundColor: '#121212',
        color: '#fff',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#333',
    },
    modalTextArea: { height: 80, textAlignVertical: 'top' },
    modalSubmitBtn: {
        backgroundColor: '#1DB954',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 20,
    },
    modalSubmitText: { color: '#000', fontWeight: 'bold', fontSize: 15 },
});