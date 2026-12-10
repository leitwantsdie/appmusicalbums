import { Album } from '@/domain/entities/Album';
import { COLORS } from '@/presentation/theme';
import { StyleSheet, Text, View } from 'react-native';

export function AlbumTrackList({ album }: { album: Album }) {
    return (
        <View style={styles.section}>
            <Text style={styles.title}>Canciones ({album.totalCanciones})</Text>
            {album.canciones.map((cancion, index) => (
                <View key={`${index}-${cancion}`} style={styles.track}>
                    <Text style={styles.number}>{index + 1}</Text>
                    <Text style={styles.name}>{cancion}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    section: { marginBottom: 24 },
    title: { color: COLORS.text, fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    track: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.surfaceMuted,
    },
    number: { color: COLORS.accent, width: 28, fontWeight: 'bold', fontSize: 14 },
    name: { color: COLORS.text, fontSize: 15, flex: 1 },
});
