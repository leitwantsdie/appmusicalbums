import { Album, CreateAlbumInput } from '../entities/Album';
import { Comentario, CreateComentarioInput } from '../entities/Comentario';

export interface AlbumRepository {
    getAlbums(): Promise<Album[]>;
    getAlbumById(id: string): Promise<Album | null>;
    createAlbum(input: CreateAlbumInput): Promise<Album>;
    updateAlbum(id: string, input: CreateAlbumInput): Promise<Album>;
    deleteAlbum(id: string): Promise<void>;
    getComentariosByAlbumId(albumId: string): Promise<Comentario[]>;
    addComentario(input: CreateComentarioInput): Promise<Comentario>;
    deleteComentario(id: string): Promise<void>;
}