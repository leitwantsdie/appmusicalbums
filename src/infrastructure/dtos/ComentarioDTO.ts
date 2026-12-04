export interface ComentarioDTO {
    id: string;
    album_id: string;
    autor: string | null;
    calificacion: number;
    contenido: string;
    created_at: string;
}