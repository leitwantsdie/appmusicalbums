import { Album, CreateAlbumInput } from '../../domain/entities/Album';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class CreateAlbumUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(input: CreateAlbumInput): Promise<Album> {
        if (!input.nombre.trim()) {
            throw new Error('El nombre del álbum es obligatorio.');
        }
        if (!input.artista.trim()) {
            throw new Error('El nombre del artista es obligatorio.');
        }

        const cancionesValidas = input.canciones.filter((c) => c.trim().length > 0);
        if (cancionesValidas.length === 0) {
            throw new Error('Debes agregar al menos una canción al álbum.');
        }

        return await this.albumRepository.createAlbum({
            ...input,
            canciones: cancionesValidas,
        });
    }
}