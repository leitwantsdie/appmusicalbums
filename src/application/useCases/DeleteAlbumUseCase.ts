import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class DeleteAlbumUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    execute(id: string): Promise<void> {
        if (!id.trim()) {
            throw new Error('No se pudo identificar el álbum que quieres eliminar.');
        }

        return this.albumRepository.deleteAlbum(id);
    }
}
