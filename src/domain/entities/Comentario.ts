export const MAX_COMENTARIO_CHARACTERS = 500;

export const countComentarioCharacters = (contenido: string): number =>
    [...contenido].length;

export interface Comentario {
    id: string;
    albumId: string;
    autor: string;
    calificacion: number;
    contenido: string;
    createdAt: string;
}

export interface CreateComentarioInput {
    albumId: string;
    autor?: string;
    calificacion: number;
    contenido: string;
}