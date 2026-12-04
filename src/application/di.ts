import { SupabaseAlbumRepository } from '../infrastructure/repositories/SupabaseAlbumRepository';
import { AddComentarioUseCase } from './useCases/AddComentarioUseCase';
import { CreateAlbumUseCase } from './useCases/CreateAlbumUseCase';
import { GetAlbumDetailUseCase } from './useCases/GetAlbumDetailUseCase';
import { GetAlbumsUseCase } from './useCases/GetAlbumsUseCase';

const albumRepository = new SupabaseAlbumRepository();

export const getAlbumsUseCase = new GetAlbumsUseCase(albumRepository);
export const getAlbumDetailUseCase = new GetAlbumDetailUseCase(albumRepository);
export const createAlbumUseCase = new CreateAlbumUseCase(albumRepository);
export const addComentarioUseCase = new AddComentarioUseCase(albumRepository);