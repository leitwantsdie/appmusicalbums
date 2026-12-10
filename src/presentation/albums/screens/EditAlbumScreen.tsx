import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { albumUseCases } from '@/di';
import { Album, CreateAlbumInput } from '@/domain/entities/Album';
import { AlbumForm } from '@/presentation/albums/components/AlbumForm';
import { COLORS } from '@/presentation/theme';

export default function EditAlbumScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [album, setAlbum] = useState<Album | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();

    useEffect(() => {
        let mounted = true;

        const loadAlbum = async () => {
            try {
                const detail = await albumUseCases.getAlbumDetail.execute(id);
                if (mounted) setAlbum(detail.album);
            } catch (error) {
                if (mounted) {
                    Alert.alert('Error', error instanceof Error ? error.message : 'No se pudo cargar el álbum.');
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        void loadAlbum();
        return () => { mounted = false; };
    }, [id]);

    const updateAlbum = async (input: CreateAlbumInput) => {
        try {
            setSubmitting(true);
            await albumUseCases.updateAlbum.execute(id, input);
            Alert.alert('Éxito', 'El álbum se actualizó correctamente.');
            router.back();
        } catch (error) {
            Alert.alert('Atención', error instanceof Error ? error.message : 'No se pudo actualizar el álbum.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <View style={styles.status}><ActivityIndicator color={COLORS.accent} /></View>;
    }

    if (!album) {
        return <View style={styles.status}><Text style={styles.error}>No se encontró el álbum.</Text></View>;
    }

    return (
        <View style={styles.container}>
            <AlbumForm
                key={album.id}
                initialAlbum={album}
                submitting={submitting}
                submitLabel="Guardar cambios"
                onSubmit={(input) => { void updateAlbum(input); }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    status: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
    error: { color: COLORS.text },
});
