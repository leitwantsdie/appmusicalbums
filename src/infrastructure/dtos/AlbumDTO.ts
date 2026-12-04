export interface AlbumDTO {
    id: string;
    nombre: string;
    artista: string;
    descripcion: string | null;
    imagen_url: string | null;
    canciones: string[] | null;
    total_canciones: number;
    created_at: string;
}