import ApiService from './ApiService'
import endpointConfig from '@/configs/endpoint.config'
import type {
    SignInCredential,
    SignUpCredential,
    ForgotPassword,
    ResetPassword,
    SignInResponse,
    SignUpResponse,
} from '@/@types/auth'

/** Respuesta real del backend ABT (POST /auth/login). */
type TokenSalida = {
    access_token: string
    token_type: string
    rol: string
    username: string
}

/** El formulario envía "email", pero el backend autentica por username. */
export async function apiSignIn(data: SignInCredential) {
    const resp = await ApiService.fetchDataWithAxios<TokenSalida>({
        url: endpointConfig.signIn,
        method: 'post',
        data: { username: data.email, password: data.password },
    })
    const result: SignInResponse = {
        token: resp.access_token,
        user: {
            userId: resp.username,
            userName: resp.username,
            authority: [resp.rol],
            avatar: '',
            email: data.email,
        },
    }
    return result
}

export async function apiSignUp(data: SignUpCredential) {
    return ApiService.fetchDataWithAxios<SignUpResponse>({
        url: endpointConfig.signUp,
        method: 'post',
        data,
    })
}

export async function apiSignOut() {
    // El backend usa JWT sin estado: basta con descartar el token en el cliente
    return Promise.resolve(true)
}

export async function apiForgotPassword<T>(data: ForgotPassword) {
    return ApiService.fetchDataWithAxios<T>({
        url: endpointConfig.forgotPassword,
        method: 'post',
        data,
    })
}

export async function apiResetPassword<T>(data: ResetPassword) {
    return ApiService.fetchDataWithAxios<T>({
        url: endpointConfig.resetPassword,
        method: 'post',
        data,
    })
}
