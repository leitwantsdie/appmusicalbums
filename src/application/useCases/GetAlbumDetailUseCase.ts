import { Album } from '../../domain/entities/Album';
import { Comentario } from '../../domain/entities/Comentario';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export interface AlbumDetailResult {
    album: Album;
    comentarios: Comentario[];
    promedioCalificacion: number;
}

export class GetAlbumDetailUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(albumId: string): Promise<AlbumDetailResult> {
        if (!albumId) {
            throw new Error('El ID del álbum es requerido.');
        }

        const [album, comentarios] = await Promise.all([
            this.albumRepository.getAlbumById(albumId),
            this.albumRepository.getComentariosByAlbumId(albumId),
        ]);

        if (!album) {
            throw new Error('No se encontró el álbum solicitado.');
        }

        const promedioCalificacion =
            comentarios.length > 0
                ? Number(
                    (
                        comentarios.reduce((acc, item) => acc + item.calificacion, 0) /
                        comentarios.length
                    ).toFixed(2)
                )
                : 0;

        return {
            album,
            comentarios,
            promedioCalificacion,
        };
    }
}