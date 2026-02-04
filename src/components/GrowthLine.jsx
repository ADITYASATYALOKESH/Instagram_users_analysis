import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

const GrowthLine = ({ growth }) => {
    const years = Object.keys(growth);

    const data = {
        labels: years,
        datasets: [
            {
                label: "Users",
                data: years.map(y => growth[y].users),
                borderColor: "#22C55E",
                tension: 0.4
            },
            {
                label: "Installations",
                data: years.map(y => growth[y].installations),
                borderColor: "#EF4444",
                tension: 0.4
            }
        ]
    };

    return <Line data={data} />;
};

export default GrowthLine;
