import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { getAlbumsUseCase } from '../../application/di';
import { Album } from '../../domain/entities/Album';

export default function AlbumsListScreen() {
    const [albums, setAlbums] = useState<Album[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const router = useRouter();

    const cargarAlbums = async () => {
        try {
            const data = await getAlbumsUseCase.execute();
            setAlbums(data);
        } catch (error) {
            console.error('Error al cargar álbumes:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            cargarAlbums();
        }, [])
    );

    const onRefresh = () => {
        setRefreshing(true);
        cargarAlbums();
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1DB954" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={albums}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#1DB954" />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="musical-notes-outline" size={48} color="#555" />
                        <Text style={styles.emptyText}>Aún no hay álbumes registrados.</Text>
                        <Text style={styles.emptySubtext}>Ve a la pestaña "Agregar Álbum" para subir el primero.</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        activeOpacity={0.8}
                        onPress={() => router.push(`/album/${item.id}` as any)}
                    >
                        {item.imagenUrl ? (
                            <Image source={{ uri: item.imagenUrl }} style={styles.cover} />
                        ) : (
                            <View style={[styles.cover, styles.placeholderCover]}>
                                <Ionicons name="disc" size={32} color="#666" />
                            </View>
                        )}
                        <View style={styles.info}>
                            <Text style={styles.title} numberOfLines={1}>
                                {item.nombre}
                            </Text>
                            <Text style={styles.artist} numberOfLines={1}>
                                {item.artista}
                            </Text>
                            <Text style={styles.tracksCount}>
                                {item.totalCanciones} {item.totalCanciones === 1 ? 'canción' : 'canciones'}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#666" />
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
    listContent: { padding: 16, gap: 12 },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 12,
    },
    cover: { width: 64, height: 64, borderRadius: 8 },
    placeholderCover: {
        backgroundColor: '#2A2A2A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: { flex: 1, marginLeft: 14 },
    title: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    artist: { color: '#B3B3B3', fontSize: 14, marginTop: 2 },
    tracksCount: { color: '#1DB954', fontSize: 12, marginTop: 4, fontWeight: '600' },
    emptyContainer: { alignItems: 'center', marginTop: 80, paddingHorizontal: 32 },
    emptyText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginTop: 12 },
    emptySubtext: { color: '#888', fontSize: 13, textAlign: 'center', marginTop: 6 },
});