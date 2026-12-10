import { Ionicons } from '@expo/vector-icons';
import { Comentario } from '@/domain/entities/Comentario';
import { COLORS } from '@/presentation/theme';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AlbumCommentsProps {
    comments: Comentario[];
    deletingId: string | null;
    onRate: () => void;
    onDelete: (comment: Comentario) => void;
}

export function AlbumComments({ comments, deletingId, onRate, onDelete }: AlbumCommentsProps) {
    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <Text style={styles.title}>Reseñas y Comentarios</Text>
                <TouchableOpacity style={styles.rateButton} onPress={onRate}>
                    <Ionicons name="chatbubble-ellipses-outline" size={16} color={COLORS.background} />
                    <Text style={styles.rateText}>Calificar</Text>
                </TouchableOpacity>
            </View>

            {comments.length === 0 ? (
                <Text style={styles.empty}>Sé el primero en calificar este álbum.</Text>
            ) : comments.map((comment) => (
                <View key={comment.id} style={styles.card}>
                    <View style={styles.commentHeader}>
                        <Text style={styles.author}>{comment.autor}</Text>
                        <View style={styles.stars}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Ionicons
                                    key={star}
                                    name={star <= comment.calificacion ? 'star' : 'star-outline'}
                                    size={14}
                                    color={COLORS.star}
                                />
                            ))}
                        </View>
                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => onDelete(comment)}
                            disabled={deletingId !== null}
                            accessibilityRole="button"
                            accessibilityLabel={`Eliminar comentario de ${comment.autor}`}
                        >
                            {deletingId === comment.id ? (
                                <ActivityIndicator size="small" color={COLORS.danger} />
                            ) : (
                                <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
                            )}
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.body}>{comment.contenido}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    section: { marginBottom: 24 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    title: { color: COLORS.text, fontSize: 18, fontWeight: 'bold' },
    rateButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.accent,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    rateText: { color: COLORS.background, fontWeight: 'bold', marginLeft: 6, fontSize: 13 },
    empty: { color: COLORS.textMuted, fontStyle: 'italic', textAlign: 'center', marginTop: 10 },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
    },
    commentHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
    author: { color: COLORS.text, fontWeight: 'bold', fontSize: 14, flex: 1 },
    stars: { flexDirection: 'row', gap: 2 },
    deleteButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    body: { color: '#DDD', fontSize: 14, lineHeight: 19 },
});
