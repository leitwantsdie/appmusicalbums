import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/presentation/theme';
import { countComentarioCharacters, MAX_COMENTARIO_CHARACTERS } from '@/domain/entities/Comentario';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';

export interface ReviewDraft {
    autor: string;
    calificacion: number;
    contenido: string;
}

interface ReviewModalProps {
    visible: boolean;
    submitting: boolean;
    onClose: () => void;
    onSubmit: (review: ReviewDraft) => Promise<boolean>;
}

export function ReviewModal({ visible, submitting, onClose, onSubmit }: ReviewModalProps) {
    const [autor, setAutor] = useState('');
    const [calificacion, setCalificacion] = useState(5);
    const [contenido, setContenido] = useState('');

    const handleContentChange = (text: string) => {
        const characters = [...text];
        setContenido(characters.length > MAX_COMENTARIO_CHARACTERS
            ? characters.slice(0, MAX_COMENTARIO_CHARACTERS).join('')
            : text);
    };

    const handleSubmit = async () => {
        const saved = await onSubmit({ autor, calificacion, contenido });
        if (!saved) return;

        setAutor('');
        setCalificacion(5);
        setContenido('');
    };

    return (
        <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.panel}>
                        <View style={styles.header}>
                            <Text style={styles.title}>Calificar Álbum</Text>
                            <TouchableOpacity onPress={onClose} accessibilityLabel="Cerrar">
                                <Ionicons name="close" size={24} color={COLORS.text} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.label}>Tu puntuación:</Text>
                        <View style={styles.stars}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <TouchableOpacity key={star} onPress={() => setCalificacion(star)}>
                                    <Ionicons
                                        name={star <= calificacion ? 'star' : 'star-outline'}
                                        size={36}
                                        color={COLORS.star}
                                    />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.label}>Tu nombre (opcional):</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ej. Carlos (o déjalo vacío para Anónimo)"
                            placeholderTextColor={COLORS.textSubtle}
                            value={autor}
                            onChangeText={setAutor}
                        />

                        <Text style={styles.label}>Comentario *:</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="¿Qué te pareció este álbum?"
                            placeholderTextColor={COLORS.textSubtle}
                            value={contenido}
                            onChangeText={handleContentChange}
                            multiline
                            numberOfLines={3}
                        />
                        <Text style={styles.characterCount}>
                            {countComentarioCharacters(contenido)}/{MAX_COMENTARIO_CHARACTERS} caracteres
                        </Text>

                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={() => { void handleSubmit(); }}
                            disabled={submitting}
                        >
                            {submitting ? (
                                <ActivityIndicator color={COLORS.background} />
                            ) : (
                                <Text style={styles.submitText}>Publicar Reseña</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, justifyContent: 'flex-end' },
    panel: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
        width: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: { color: COLORS.text, fontSize: 18, fontWeight: 'bold' },
    label: { color: '#CCC', fontSize: 14, marginBottom: 8, marginTop: 10 },
    stars: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 8 },
    input: {
        backgroundColor: COLORS.background,
        color: COLORS.text,
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#333',
    },
    textArea: { height: 80, textAlignVertical: 'top' },
    characterCount: { color: COLORS.textMuted, fontSize: 12, textAlign: 'right', marginTop: 4 },
    submitButton: {
        backgroundColor: COLORS.accent,
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 20,
    },
    submitText: { color: COLORS.background, fontWeight: 'bold', fontSize: 15 },
});
