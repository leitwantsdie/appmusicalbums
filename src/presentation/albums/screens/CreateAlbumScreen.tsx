import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { albumUseCases } from '@/di';
import { CreateAlbumInput } from '@/domain/entities/Album';
import { AlbumForm } from '@/presentation/albums/components/AlbumForm';

export default function CreateAlbumScreen() {
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();

    const createAlbum = async (input: CreateAlbumInput) => {
        try {
            setSubmitting(true);
            await albumUseCases.createAlbum.execute(input);
            Alert.alert('Éxito', 'El álbum se publicó correctamente.');
            router.replace('/');
        } catch (error) {
            Alert.alert('Atención', error instanceof Error ? error.message : 'Ocurrió un error al guardar el álbum.');
        } finally {
            setSubmitting(false);
        }
    };

    return <AlbumForm submitting={submitting} submitLabel="Publicar Álbum" onSubmit={(input) => { void createAlbum(input); }} />;
}
