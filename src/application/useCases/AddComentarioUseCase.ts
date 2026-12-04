import { Comentario, CreateComentarioInput } from '../../domain/entities/Comentario';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';

export class AddComentarioUseCase {
    constructor(private readonly albumRepository: AlbumRepository) { }

    async execute(input: CreateComentarioInput): Promise<Comentario> {
        if (input.calificacion < 1 || input.calificacion > 5) {
            throw new Error('La calificación debe estar entre 1 y 5 estrellas.');
        }
        if (!input.contenido.trim()) {
            throw new Error('Escribe un comentario antes de enviar.');
        }

        return await this.albumRepository.addComentario(input);
    }
}