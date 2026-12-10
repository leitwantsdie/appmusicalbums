import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { albumUseCases } from '@/di';
import { Album } from '@/domain/entities/Album';
import { AlbumCard } from '@/presentation/albums/components/AlbumCard';
import { COLORS } from '@/presentation/theme';

export default function AlbumsListScreen() {
    const [albums, setAlbums] = useState<Album[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingAlbumId, setDeletingAlbumId] = useState<string | null>(null);
    const router = useRouter();

    const loadAlbums = useCallback(async () => {
        try {
            setAlbums(await albumUseCases.getAlbums.execute());
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'No se pudieron cargar los álbumes.');
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        void loadAlbums();
    }, [loadAlbums]));

    const confirmAlbumDeletion = (album: Album) => {
        Alert.alert(
            'Eliminar álbum',
            `¿Quieres eliminar "${album.nombre}" y sus comentarios? Esta acción no se puede deshacer.`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => { void deleteAlbum(album); },
                },
            ]
        );
    };

    const deleteAlbum = async (album: Album) => {
        if (deletingAlbumId) return;

        setDeletingAlbumId(album.id);
        try {
            await albumUseCases.deleteAlbum.execute(album.id);
            setAlbums((current) => current.filter(({ id }) => id !== album.id));
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo eliminar el álbum.');
        } finally {
            setDeletingAlbumId(null);
        }
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={albums}
                keyExtractor={({ id }) => id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={loading ? undefined : (
                    <View style={styles.empty}>
                        <Ionicons name="musical-notes-outline" size={48} color={COLORS.textSubtle} />
                        <Text style={styles.emptyTitle}>Aún no hay álbumes registrados.</Text>
                        <Text style={styles.emptyText}>
                            Ve a la pestaña Agregar Álbum para subir el primero.
                        </Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <AlbumCard
                        album={item}
                        deleting={deletingAlbumId === item.id}
                        onPress={() => router.push(`/album/${item.id}` as any)}
                        onDelete={() => confirmAlbumDeletion(item)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    list: { padding: 16, gap: 12 },
    empty: { alignItems: 'center', marginTop: 80, paddingHorizontal: 32 },
    emptyTitle: { color: COLORS.text, fontSize: 16, fontWeight: 'bold', marginTop: 12 },
    emptyText: { color: COLORS.textMuted, fontSize: 13, textAlign: 'center', marginTop: 6 },
});
