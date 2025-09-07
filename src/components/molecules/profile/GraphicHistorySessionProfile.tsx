import type { ChartData } from "../../../type/ui/chart/chart";
import CardLayout from "../../layout/card.layout";
import LineChartComponent from "../../organims/chart/LineChart";


export default function GraphicHistorySessionProfile() {


    const myDataForLineAndBar: ChartData[] = [
        { name: 'Enero', uv: 4000, pv: 3000 },
        { name: 'Febrero', uv: 3000, pv: 7000 },
        { name: 'Febrero', uv: 3001, pv: 1398 },
        { name: 'Febrero', uv: 2000, pv: 150 },
        { name: 'Febrero', uv: 5000, pv: 4700 },
        { name: 'Febrero', uv: 3000, pv: 1000 },
    ];

    return (
        <CardLayout full>
            <div>
                <LineChartComponent
                    data={myDataForLineAndBar}
                    dataKeys={['pv', 'uv']}
                    title="Actividad de usuario"
                />
            </div>
        </CardLayout>
    )
}

