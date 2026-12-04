import { Album } from '../../domain/entities/Album';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class GetAlbumsUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(): Promise<Album[]> {
        return await this.albumRepository.getAlbums();
    }
}