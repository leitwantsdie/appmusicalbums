import { Album, CreateAlbumInput } from '../../domain/entities/Album';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export function normalizeAlbumInput(input: CreateAlbumInput): CreateAlbumInput {
    if (!input.nombre.trim()) {
        throw new Error('El nombre del álbum es obligatorio.');
    }
    if (!input.artista.trim()) {
        throw new Error('El nombre del artista es obligatorio.');
    }

    const canciones = input.canciones.map((cancion) => cancion.trim()).filter(Boolean);
    if (canciones.length === 0) {
        throw new Error('Debes agregar al menos una canción al álbum.');
    }

    return {
        ...input,
        nombre: input.nombre.trim(),
        artista: input.artista.trim(),
        descripcion: input.descripcion.trim(),
        canciones,
    };
}

export class CreateAlbumUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(input: CreateAlbumInput): Promise<Album> {
        return await this.albumRepository.createAlbum(normalizeAlbumInput(input));
    }
}