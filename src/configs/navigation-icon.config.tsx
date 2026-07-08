import {
    PiChartDonutDuotone,
    PiClipboardTextDuotone,
    PiSirenDuotone,
    PiPaperPlaneTiltDuotone,
    PiUsersDuotone,
    PiDetectiveDuotone,
    PiChartLineUpDuotone,
} from 'react-icons/pi'

export type NavigationIcons = Record<string, JSX.Element>

const navigationIcon: NavigationIcons = {
    dashboard: <PiChartDonutDuotone />,
    denuncias: <PiClipboardTextDuotone />,
    nuevaDenuncia: <PiSirenDuotone />,
    derivaciones: <PiPaperPlaneTiltDuotone />,
    usuarios: <PiUsersDuotone />,
    auditoria: <PiDetectiveDuotone />,
    grafana: <PiChartLineUpDuotone />,
}

export default navigationIcon
