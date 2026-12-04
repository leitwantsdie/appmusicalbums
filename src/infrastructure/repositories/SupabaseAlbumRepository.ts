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
        let publicImageUrl = '';

        if (input.imagenUri) {
            const fileExt = input.imagenUri.split('.').pop()?.toLowerCase() || 'jpg';
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

            const response = await fetch(input.imagenUri);
            const arrayBuffer = await response.arrayBuffer();

            const { error: uploadError } = await supabase.storage
                .from('portadas')
                .upload(fileName, arrayBuffer, {
                    contentType: `image/${fileExt === 'png' ? 'png' : 'jpeg'}`,
                    upsert: false,
                });

            if (uploadError) throw new Error(`Error al subir imagen: ${uploadError.message}`);

            const { data: publicUrlData } = supabase.storage
                .from('portadas')
                .getPublicUrl(fileName);

            publicImageUrl = publicUrlData.publicUrl;
        }

        const cancionesLimpias = input.canciones
            .map((c) => c.trim())
            .filter((c) => c.length > 0);

        const { data, error } = await supabase
            .from('albums')
            .insert({
                nombre: input.nombre.trim(),
                artista: input.artista.trim(),
                descripcion: input.descripcion.trim(),
                imagen_url: publicImageUrl,
                canciones: cancionesLimpias,
                total_canciones: cancionesLimpias.length,
            })
            .select()
            .single();

        if (error) throw new Error(`Error al guardar álbum: ${error.message}`);
        return AlbumMapper.toAlbumEntity(data as AlbumDTO);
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
        const autorFinal = input.autor && input.autor.trim().length > 0
            ? input.autor.trim()
            : 'Anónimo';

        const { data, error } = await supabase
            .from('comentarios')
            .insert({
                album_id: input.albumId,
                autor: autorFinal,
                calificacion: input.calificacion,
                contenido: input.contenido.trim(),
            })
            .select()
            .single();

        if (error) throw new Error(`Error al guardar comentario: ${error.message}`);
        return AlbumMapper.toComentarioEntity(data as ComentarioDTO);
    }
}