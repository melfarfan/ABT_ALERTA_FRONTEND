import { lazy } from 'react'
import authRoute from './authRoute'
import type { Routes } from '@/@types/routes'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes: Routes = [
    {
        key: 'dashboard',
        path: '/dashboard',
        component: lazy(() => import('@/views/abt/Dashboard')),
        authority: [],
    },
    {
        key: 'denuncias',
        path: '/denuncias',
        component: lazy(() => import('@/views/abt/Denuncias')),
        authority: [],
    },
    {
        key: 'nuevaDenuncia',
        path: '/denuncias/nueva',
        component: lazy(() => import('@/views/abt/NuevaDenuncia')),
        authority: [],
    },
    {
        key: 'derivaciones',
        path: '/derivaciones',
        component: lazy(() => import('@/views/abt/Derivaciones')),
        authority: [],
    },
    {
        key: 'usuarios',
        path: '/usuarios',
        component: lazy(() => import('@/views/abt/Usuarios')),
        authority: ['admin', 'auditor'],
    },
    {
        key: 'auditoria',
        path: '/auditoria',
        component: lazy(() => import('@/views/abt/Auditoria')),
        authority: ['admin', 'auditor'],
    },
    {
        key: 'grafana',
        path: '/grafana',
        component: lazy(() => import('@/views/abt/Grafana')),
        authority: ['admin'],
    },
    {
        key: 'accessDenied',
        path: '/access-denied',
        component: lazy(() => import('@/views/abt/AccessDenied')),
        authority: [],
    },
]
