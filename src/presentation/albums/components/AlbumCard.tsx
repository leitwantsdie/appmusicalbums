import { Ionicons } from '@expo/vector-icons';
import { Album } from '@/domain/entities/Album';
import { COLORS } from '@/presentation/theme';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AlbumCardProps {
    album: Album;
    deleting: boolean;
    onPress: () => void;
    onDelete: () => void;
}

export function AlbumCard({ album, deleting, onPress, onDelete }: AlbumCardProps) {
    return (
        <View style={styles.card}>
            <TouchableOpacity
                style={styles.content}
                activeOpacity={0.8}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={`Abrir álbum ${album.nombre}`}
            >
                {album.imagenUrl ? (
                    <Image source={{ uri: album.imagenUrl }} style={styles.cover} resizeMode="cover" />
                ) : (
                    <View style={[styles.cover, styles.placeholderCover]}>
                        <Ionicons name="disc" size={32} color={COLORS.textSubtle} />
                    </View>
                )}
                <View style={styles.info}>
                    <Text style={styles.title} numberOfLines={1}>{album.nombre}</Text>
                    <Text style={styles.artist} numberOfLines={1}>{album.artista}</Text>
                    <Text style={styles.tracksCount}>
                        {album.totalCanciones} {album.totalCanciones === 1 ? 'canción' : 'canciones'}
                    </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textSubtle} />
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={onDelete}
                disabled={deleting}
                accessibilityRole="button"
                accessibilityLabel={`Eliminar álbum ${album.nombre}`}
            >
                {deleting ? (
                    <ActivityIndicator size="small" color={COLORS.danger} />
                ) : (
                    <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: 12,
    },
    content: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    cover: { width: 64, height: 64, borderRadius: 8 },
    placeholderCover: {
        backgroundColor: COLORS.surfacePlaceholder,
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: { flex: 1, marginLeft: 14 },
    title: { color: COLORS.text, fontSize: 16, fontWeight: 'bold' },
    artist: { color: COLORS.textSecondary, fontSize: 14, marginTop: 2 },
    tracksCount: { color: COLORS.accent, fontSize: 12, marginTop: 4, fontWeight: '600' },
    deleteButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 6,
    },
});
