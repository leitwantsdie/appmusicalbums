import { Album, CreateAlbumInput } from '../../domain/entities/Album';
import { Comentario, CreateComentarioInput } from '../../domain/entities/Comentario';
import { AlbumRepository } from '../../domain/repositories/AlbumRepository';
import { AlbumDTO } from '../dtos/AlbumDTO';
import { ComentarioDTO } from '../dtos/ComentarioDTO';
import { AlbumMapper } from '../mappers/AlbumMapper';
import { supabase } from '../supabase/supabaseClient';

export class SupabaseAlbumRepository implements AlbumRepository {
    async getAlbums(): Promise<Album[]> {
        const { data, error } = await supabase
            .from('albums')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw new Error(error.message);
        return (data as AlbumDTO[]).map(AlbumMapper.toAlbumEntity);
    }

    async getAlbumById(id: string): Promise<Album | null> {
        const { data, error } = await supabase
            .from('albums')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null;
            throw new Error(error.message);
        }

        return AlbumMapper.toAlbumEntity(data as AlbumDTO);
    }

    async createAlbum(input: CreateAlbumInput): Promise<Album> {
        const publicImageUrl = await this.uploadCover(input.imagenUri);

        const { data, error } = await supabase
            .from('albums')
            .insert({
                nombre: input.nombre,
                artista: input.artista,
                descripcion: input.descripcion,
                imagen_url: publicImageUrl,
                canciones: input.canciones,
                total_canciones: input.canciones.length,
            })
            .select()
            .single();

        if (error) throw new Error(`Error al guardar álbum: ${error.message}`);
        return AlbumMapper.toAlbumEntity(data as AlbumDTO);
    }

    async updateAlbum(id: string, input: CreateAlbumInput): Promise<Album> {
        const publicImageUrl = await this.uploadCover(input.imagenUri);
        const { data, error } = await supabase
            .from('albums')
            .update({
                nombre: input.nombre,
                artista: input.artista,
                descripcion: input.descripcion,
                canciones: input.canciones,
                total_canciones: input.canciones.length,
                ...(publicImageUrl ? { imagen_url: publicImageUrl } : {}),
            })
            .eq('id', id)
            .select()
            .single();

        if (error) throw new Error(`Error al actualizar álbum: ${error.message}`);
        return AlbumMapper.toAlbumEntity(data as AlbumDTO);
    }

    async deleteAlbum(id: string): Promise<void> {
        const { error } = await supabase
            .from('albums')
            .delete()
            .eq('id', id)
            .select('id')
            .single();

        if (!error) return;
        if (error.code !== '23503') {
            throw new Error(`Error al eliminar álbum: ${error.message}`);
        }

        const { error: comentariosError } = await supabase
            .from('comentarios')
            .delete()
            .eq('album_id', id);

        if (comentariosError) {
            throw new Error(`Error al eliminar comentarios del álbum: ${comentariosError.message}`);
        }

        const { error: retryError } = await supabase
            .from('albums')
            .delete()
            .eq('id', id)
            .select('id')
            .single();

        if (retryError) throw new Error(`Error al eliminar álbum: ${retryError.message}`);
    }

    async getComentariosByAlbumId(albumId: string): Promise<Comentario[]> {
        const { data, error } = await supabase
            .from('comentarios')
            .select('*')
            .eq('album_id', albumId)
            .order('created_at', { ascending: false });

        if (error) throw new Error(error.message);
        return (data as ComentarioDTO[]).map(AlbumMapper.toComentarioEntity);
    }

    async addComentario(input: CreateComentarioInput): Promise<Comentario> {
        const { data, error } = await supabase
            .from('comentarios')
            .insert({
                album_id: input.albumId,
                autor: input.autor,
                calificacion: input.calificacion,
                contenido: input.contenido,
            })
            .select()
            .single();

        if (error) throw new Error(`Error al guardar comentario: ${error.message}`);
        return AlbumMapper.toComentarioEntity(data as ComentarioDTO);
    }

    async deleteComentario(id: string): Promise<void> {
        const { error } = await supabase
            .from('comentarios')
            .delete()
            .eq('id', id)
            .select('id')
            .single();

        if (error) throw new Error(`Error al eliminar comentario: ${error.message}`);
    }

    private async uploadCover(imageUri: string): Promise<string> {
        if (!imageUri) return '';

        const fileExt = imageUri.split('.').pop()?.toLowerCase() || 'jpg';
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const response = await fetch(imageUri);
        const arrayBuffer = await response.arrayBuffer();

        const { error } = await supabase.storage
            .from('portadas')
            .upload(fileName, arrayBuffer, {
                contentType: `image/${fileExt === 'png' ? 'png' : 'jpeg'}`,
                upsert: false,
            });

        if (error) throw new Error(`Error al subir imagen: ${error.message}`);

        const { data } = supabase.storage.from('portadas').getPublicUrl(fileName);
        return data.publicUrl;
    }
}