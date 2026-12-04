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