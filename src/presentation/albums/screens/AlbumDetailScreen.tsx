import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { albumUseCases } from '@/di';
import { Album } from '@/domain/entities/Album';
import { Comentario } from '@/domain/entities/Comentario';
import { AlbumComments } from '@/presentation/albums/components/AlbumComments';
import { AlbumHero } from '@/presentation/albums/components/AlbumHero';
import { AlbumTrackList } from '@/presentation/albums/components/AlbumTrackList';
import { ReviewDraft, ReviewModal } from '@/presentation/albums/components/ReviewModal';
import { COLORS } from '@/presentation/theme';

export default function AlbumDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [album, setAlbum] = useState<Album | null>(null);
    const [comments, setComments] = useState<Comentario[]>([]);
    const [rating, setRating] = useState(0);
    const [loading, setLoading] = useState(true);
    const [reviewModalVisible, setReviewModalVisible] = useState(false);
    const [submittingReview, setSubmittingReview] = useState(false);
    const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
    const [scrollY] = useState(() => new Animated.Value(0));
    const router = useRouter();
    const pullCompensation = scrollY.interpolate({
        inputRange: [-280, 0],
        outputRange: [-280, 0],
        extrapolate: 'clamp',
    });

    const loadDetail = useCallback(async () => {
        if (!id) return;
        try {
            const detail = await albumUseCases.getAlbumDetail.execute(id);
            setAlbum(detail.album);
            setComments(detail.comentarios);
            setRating(detail.promedioCalificacion);
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo cargar el álbum.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useFocusEffect(useCallback(() => {
        void loadDetail();
    }, [loadDetail]));

    const submitReview = async ({ autor, calificacion, contenido }: ReviewDraft) => {
        if (!id) return false;

        setSubmittingReview(true);
        try {
            await albumUseCases.addComentario.execute({ albumId: id, autor, calificacion, contenido });
            setReviewModalVisible(false);
            await loadDetail();
            return true;
        } catch (error) {
            Alert.alert('Atención', error instanceof Error ? error.message : 'No se pudo guardar tu comentario.');
            return false;
        } finally {
            setSubmittingReview(false);
        }
    };

    const deleteComment = async (comment: Comentario) => {
        if (deletingCommentId) return;

        setDeletingCommentId(comment.id);
        try {
            await albumUseCases.deleteComentario.execute(comment.id);
            const remainingComments = comments.filter(({ id: commentId }) => commentId !== comment.id);
            setComments(remainingComments);
            setRating(remainingComments.length
                ? Number((remainingComments.reduce((total, item) => total + item.calificacion, 0) / remainingComments.length).toFixed(2))
                : 0);
        } catch (error) {
            Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo eliminar el comentario.');
        } finally {
            setDeletingCommentId(null);
        }
    };

    const confirmCommentDeletion = (comment: Comentario) => {
        Alert.alert(
            'Eliminar comentario',
            '¿Quieres eliminar este comentario? Esta acción no se puede deshacer.',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => { void deleteComment(comment); },
                },
            ]
        );
    };

    if (loading) {
        return <View style={styles.center} />;
    }
    if (!album) {
        return <View style={styles.center}><Text style={styles.status}>Álbum no encontrado.</Text></View>;
    }

    return (
        <View style={styles.container}>
            <Animated.ScrollView
                contentContainerStyle={styles.content}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: Platform.OS !== 'web' }
                )}
                scrollEventThrottle={16}
            >
                <Animated.View style={{ transform: [{ translateY: pullCompensation }] }}>
                    <AlbumHero
                        album={album}
                        rating={rating}
                        commentCount={comments.length}
                        scrollY={scrollY}
                        onEdit={() => router.push({ pathname: '/album/editar/[id]', params: { id: album.id } })}
                    />
                    {album.descripcion ? (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Descripción</Text>
                            <Text style={styles.description}>{album.descripcion}</Text>
                        </View>
                    ) : null}
                    <AlbumTrackList album={album} />
                    <AlbumComments
                        comments={comments}
                        deletingId={deletingCommentId}
                        onRate={() => setReviewModalVisible(true)}
                        onDelete={confirmCommentDeletion}
                    />
                </Animated.View>
            </Animated.ScrollView>
            <ReviewModal
                visible={reviewModalVisible}
                submitting={submittingReview}
                onClose={() => setReviewModalVisible(false)}
                onSubmit={submitReview}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    status: { color: COLORS.text },
    content: { paddingHorizontal: 20, paddingBottom: 40 },
    section: { marginBottom: 24 },
    sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    description: { color: '#CCCCCC', fontSize: 14, lineHeight: 20 },
});
