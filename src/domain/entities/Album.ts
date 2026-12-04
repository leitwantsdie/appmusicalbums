export interface Album {
    id: string;
    nombre: string;
    artista: string;
    descripcion: string;
    imagenUrl: string;
    canciones: string[];
    totalCanciones: number;
    createdAt: string;
}

export interface CreateAlbumInput {
    nombre: string;
    artista: string;
    descripcion: string;
    imagenUri: string;
    canciones: string[];
}