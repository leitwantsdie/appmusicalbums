import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class DeleteComentarioUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    execute(id: string): Promise<void> {
        if (!id.trim()) {
            throw new Error('No se pudo identificar el comentario que quieres eliminar.');
        }

        return this.albumRepository.deleteComentario(id);
    }
}
