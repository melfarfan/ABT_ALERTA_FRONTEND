import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'

import type { NavigationTree } from '@/@types/navigation'

const navigationConfig: NavigationTree[] = [
    {
        key: 'dashboard',
        path: '/dashboard',
        title: 'Dashboard',
        translateKey: '',
        icon: 'dashboard',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: [],
    },
    {
        key: 'gestion',
        path: '',
        title: 'Gestión de denuncias',
        translateKey: '',
        icon: '',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [],
        subMenu: [
            {
                key: 'denuncias',
                path: '/denuncias',
                title: 'Denuncias',
                translateKey: '',
                icon: 'denuncias',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
            {
                key: 'nuevaDenuncia',
                path: '/denuncias/nueva',
                title: 'Nueva denuncia',
                translateKey: '',
                icon: 'nuevaDenuncia',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
            {
                key: 'derivaciones',
                path: '/derivaciones',
                title: 'Derivaciones Telegram',
                translateKey: '',
                icon: 'derivaciones',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
        ],
    },
    {
        key: 'administracion',
        path: '',
        title: 'Administración',
        translateKey: '',
        icon: '',
        type: NAV_ITEM_TYPE_TITLE,
        authority: ['admin', 'auditor'],
        subMenu: [
            {
                key: 'usuarios',
                path: '/usuarios',
                title: 'Usuarios',
                translateKey: '',
                icon: 'usuarios',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin', 'auditor'],
                subMenu: [],
            },
            {
                key: 'auditoria',
                path: '/auditoria',
                title: 'Auditoría',
                translateKey: '',
                icon: 'auditoria',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin', 'auditor'],
                subMenu: [],
            },
            {
                key: 'grafana',
                path: '/grafana',
                title: 'Métricas Grafana',
                translateKey: '',
                icon: 'grafana',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin'],
                subMenu: [],
            },
        ],
    },
]

export default navigationConfig
