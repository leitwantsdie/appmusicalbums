import { Album } from '../../domain/entities/Album';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class GetAlbumsUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    execute(): Promise<Album[]> {
        return this.albumRepository.getAlbums();
    }
}