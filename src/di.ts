import { SupabaseAlbumRepository } from '@/infrastructure/repositories/SupabaseAlbumRepository';
import { AddComentarioUseCase } from '@/application/useCases/AddComentarioUseCase';
import { CreateAlbumUseCase } from '@/application/useCases/CreateAlbumUseCase';
import { DeleteAlbumUseCase } from '@/application/useCases/DeleteAlbumUseCase';
import { DeleteComentarioUseCase } from '@/application/useCases/DeleteComentarioUseCase';
import { GetAlbumDetailUseCase } from '@/application/useCases/GetAlbumDetailUseCase';
import { GetAlbumsUseCase } from '@/application/useCases/GetAlbumsUseCase';
import { UpdateAlbumUseCase } from '@/application/useCases/UpdateAlbumUseCase';

const albumRepository = new SupabaseAlbumRepository();

export const albumUseCases = {
    getAlbums: new GetAlbumsUseCase(albumRepository),
    getAlbumDetail: new GetAlbumDetailUseCase(albumRepository),
    createAlbum: new CreateAlbumUseCase(albumRepository),
    addComentario: new AddComentarioUseCase(albumRepository),
    deleteAlbum: new DeleteAlbumUseCase(albumRepository),
    deleteComentario: new DeleteComentarioUseCase(albumRepository),
    updateAlbum: new UpdateAlbumUseCase(albumRepository),
};
