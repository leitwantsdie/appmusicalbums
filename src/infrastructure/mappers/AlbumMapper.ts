import { Album } from '../../domain/entities/Album';
import { Comentario } from '../../domain/entities/Comentario';
import { AlbumDTO } from '../dtos/AlbumDTO';
import { ComentarioDTO } from '../dtos/ComentarioDTO';

export class AlbumMapper {
    static toAlbumEntity(dto: AlbumDTO): Album {
        return {
            id: dto.id,
            nombre: dto.nombre,
            artista: dto.artista,
            descripcion: dto.descripcion ?? '',
            imagenUrl: dto.imagen_url ?? '',
            canciones: dto.canciones ?? [],
            totalCanciones: dto.total_canciones ?? (dto.canciones?.length || 0),
            createdAt: dto.created_at,
        };
    }

    static toComentarioEntity(dto: ComentarioDTO): Comentario {
        return {
            id: dto.id,
            albumId: dto.album_id,
            autor: dto.autor || 'Anónimo',
            calificacion: dto.calificacion,
            contenido: dto.contenido,
            createdAt: dto.created_at,
        };
    }
}