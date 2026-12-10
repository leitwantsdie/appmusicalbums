import { Album, CreateAlbumInput } from '../../domain/entities/Album';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';
import { normalizeAlbumInput } from './CreateAlbumUseCase';

export class UpdateAlbumUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(id: string, input: CreateAlbumInput): Promise<Album> {
        if (!id) {
            throw new Error('El ID del álbum es requerido.');
        }

        return await this.albumRepository.updateAlbum(id, normalizeAlbumInput(input));
    }
}
