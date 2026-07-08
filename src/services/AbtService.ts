/** Servicio tipado del backend ABT (denuncias, derivaciones, usuarios, auditoría). */
import ApiService from './ApiService'

// ----------------------------------------------------------------- tipos
export type Categoria = 'desmonte' | 'incendio' | 'otro'
export type Prioridad = 'critica' | 'alta' | 'media' | 'baja'
export type EstadoTicket =
    | 'recibida'
    | 'derivada'
    | 'en_atencion'
    | 'resuelta'
    | 'rechazada'
export type Rol = 'admin' | 'operador' | 'institucion' | 'auditor'

export interface VerificacionFirms {
    verificado: boolean
    confirmado: boolean
    focos_cercanos: number
    distancia_km: number | null
    detalle: string
}

export interface AreaProtegidaInfo {
    en_area_protegida: boolean
    nombre_area: string | null
}

export interface ResultadoPipeline {
    ticket_id: string
    categoria: Categoria
    prioridad: Prioridad
    mensaje: string
    derivado_a: string | null
    modo_envio: string | null
    firms: VerificacionFirms | null
    area_protegida: AreaProtegidaInfo | null
    evidencia_guardada: boolean
    evidencia_rechazada: string | null
}

export interface Denuncia {
    ticket_id: string
    canal: string
    categoria: Categoria
    estado: EstadoTicket
    prioridad: Prioridad
    descripcion: string
    latitud: number
    longitud: number
    nombre_denunciante: string
    resumen_ia: string | null
    en_area_protegida: boolean
    nombre_area_protegida: string | null
    firms_confirmado: boolean | null
    firms_detalle: string | null
    creado_en: string
}

export interface Derivacion {
    id: number
    ticket_id: string
    categoria: Categoria
    telefono_destino: string
    modo_envio: string
    exitoso: boolean
    mensaje: string
    creado_en: string
}

export interface Estadisticas {
    total: number
    por_categoria: Record<string, number>
    por_estado: Record<string, number>
    por_prioridad: Record<string, number>
}

export interface Usuario {
    id: number
    username: string
    email: string
    nombre_completo: string
    rol: Rol
    telefono: string | null
    institucion: string | null
    activo: boolean
    creado_en: string
}

export interface UsuarioCrear {
    username: string
    email: string
    password: string
    nombre_completo: string
    rol: Rol
    telefono?: string
    institucion?: string
}

export interface Comentario {
    id: number
    ticket_id: string
    autor: string
    contenido: string
    creado_en: string
}

export interface RegistroAuditoria {
    id: number
    usuario: string
    accion: string
    recurso: string
    detalle: string | null
    ip: string | null
    creado_en: string
}

// ----------------------------------------------------------- endpoints
const AbtService = {
    crearDenuncia(datos: {
        descripcion: string
        latitud: number
        longitud: number
        nombre_denunciante?: string
    }) {
        return ApiService.fetchDataWithAxios<ResultadoPipeline>({
            url: '/denuncias/',
            method: 'post',
            data: { canal: 'web', ...datos },
        })
    },

    crearDenunciaConImagen(datos: {
        descripcion: string
        latitud: number
        longitud: number
        nombre_denunciante?: string
        imagen: File
    }) {
        const form = new FormData()
        form.append('descripcion', datos.descripcion)
        form.append('latitud', String(datos.latitud))
        form.append('longitud', String(datos.longitud))
        form.append('nombre_denunciante', datos.nombre_denunciante ?? 'Anónimo')
        form.append('canal', 'web')
        form.append('imagen', datos.imagen)
        return ApiService.fetchDataWithAxios<ResultadoPipeline>({
            url: '/denuncias/con-imagen',
            method: 'post',
            data: form as unknown as Record<string, unknown>,
            headers: { 'Content-Type': 'multipart/form-data' },
        })
    },

    listarDenuncias(filtros?: { categoria?: Categoria; estado?: EstadoTicket }) {
        return ApiService.fetchDataWithAxios<Denuncia[]>({
            url: '/denuncias/',
            method: 'get',
            params: filtros,
        })
    },

    obtenerDenuncia(ticketId: string) {
        return ApiService.fetchDataWithAxios<Denuncia>({
            url: `/denuncias/${ticketId}`,
            method: 'get',
        })
    },

    actualizarEstado(ticketId: string, estado: EstadoTicket, comentario?: string) {
        return ApiService.fetchDataWithAxios<Denuncia>({
            url: `/denuncias/${ticketId}/estado`,
            method: 'patch',
            data: { estado, comentario },
        })
    },

    listarComentarios(ticketId: string) {
        return ApiService.fetchDataWithAxios<Comentario[]>({
            url: `/denuncias/${ticketId}/comentarios`,
            method: 'get',
        })
    },

    comentar(ticketId: string, contenido: string) {
        return ApiService.fetchDataWithAxios<Comentario>({
            url: `/denuncias/${ticketId}/comentarios`,
            method: 'post',
            data: { contenido },
        })
    },

    estadisticas() {
        return ApiService.fetchDataWithAxios<Estadisticas>({
            url: '/denuncias/estadisticas',
            method: 'get',
        })
    },

    listarDerivaciones() {
        return ApiService.fetchDataWithAxios<Derivacion[]>({
            url: '/derivaciones/',
            method: 'get',
        })
    },

    listarUsuarios() {
        return ApiService.fetchDataWithAxios<Usuario[]>({
            url: '/usuarios/',
            method: 'get',
        })
    },

    crearUsuario(datos: UsuarioCrear) {
        return ApiService.fetchDataWithAxios<Usuario>({
            url: '/usuarios/',
            method: 'post',
            data: datos as unknown as Record<string, unknown>,
        })
    },

    actualizarUsuario(
        id: number,
        cambios: Partial<
            Pick<
                Usuario,
                'nombre_completo' | 'rol' | 'telefono' | 'institucion' | 'activo'
            >
        >,
    ) {
        return ApiService.fetchDataWithAxios<Usuario>({
            url: `/usuarios/${id}`,
            method: 'patch',
            data: cambios,
        })
    },

    listarAuditoria(usuario?: string) {
        return ApiService.fetchDataWithAxios<RegistroAuditoria[]>({
            url: '/auditoria/',
            method: 'get',
            params: usuario ? { usuario } : undefined,
        })
    },
}

export default AbtService
