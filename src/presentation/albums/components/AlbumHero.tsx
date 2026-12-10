import { Album } from '@/domain/entities/Album';
import { COLORS } from '@/presentation/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AlbumHeroProps {
    album: Album;
    rating: number;
    commentCount: number;
    scrollY: Animated.Value;
    onEdit: () => void;
}

export function AlbumHero({ album, rating, commentCount, scrollY, onEdit }: AlbumHeroProps) {
    const coverScale = scrollY.interpolate({
        inputRange: [-280, 0],
        outputRange: [1.65, 1],
        extrapolate: 'clamp',
    });
    const coverTranslateY = scrollY.interpolate({
        inputRange: [-280, 0],
        outputRange: [136.5, 0],
        extrapolate: 'clamp',
    });
    const coverTransform = [{ scale: coverScale }, { translateY: coverTranslateY }];

    return (
        <View style={styles.container}>
            <View style={styles.artwork}>
                {album.imagenUrl ? (
                    <Animated.Image
                        source={{ uri: album.imagenUrl }}
                        style={[styles.cover, { transform: coverTransform }]}
                        resizeMode="cover"
                    />
                ) : (
                    <Animated.View
                        style={[styles.cover, styles.placeholder, { transform: coverTransform }]}
                    >
                        <Ionicons name="disc" size={72} color={COLORS.textSubtle} />
                    </Animated.View>
                )}
                <LinearGradient
                    colors={['rgba(18,18,18,0)', 'rgba(18,18,18,0.55)', COLORS.background]}
                    locations={[0, 0.6, 1]}
                    style={styles.gradient}
                    pointerEvents="none"
                />
            </View>
            <View style={styles.details}>
                <Text style={styles.title}>{album.nombre}</Text>
                <Text style={styles.artist}>{album.artista}</Text>
                <View style={styles.rating}>
                    <Ionicons name="star" size={18} color={COLORS.star} />
                    <Text style={styles.ratingText}>
                        {rating > 0 ? `${rating.toFixed(2)} / 5` : 'Sin calificaciones'} ({commentCount})
                    </Text>
                </View>
                <TouchableOpacity style={styles.editButton} onPress={onEdit} accessibilityLabel="Editar álbum">
                    <Ionicons name="pencil" size={16} color={COLORS.text} />
                    <Text style={styles.editButtonText}>Editar álbum</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 420,
        marginHorizontal: -20,
        marginBottom: 134,
    },
    artwork: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden' },
    cover: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
    placeholder: { backgroundColor: COLORS.surfaceMuted, justifyContent: 'center', alignItems: 'center' },
    gradient: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
    details: { position: 'absolute', left: 20, right: 20, bottom: -130, zIndex: 1 },
    title: { color: COLORS.text, fontSize: 28, fontWeight: 'bold' },
    artist: { color: COLORS.textSecondary, fontSize: 16, marginTop: 4 },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 10,
        alignSelf: 'flex-start',
    },
    ratingText: { color: COLORS.text, fontWeight: 'bold', marginLeft: 6, fontSize: 14 },
    editButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 10, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 18, backgroundColor: COLORS.surface },
    editButtonText: { color: COLORS.text, fontWeight: '600', fontSize: 13, marginLeft: 6 },
});
