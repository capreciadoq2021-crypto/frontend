import {
    Chart as ChartJS,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Title,
} from "chart.js";

import { Scatter } from "react-chartjs-2";

ChartJS.register(
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Title
);

type Props = {
    data: {
        x: number;
        y: number;
    }[];
};

export default function PerformanceScatterChart({
    data,
}: Props) {

    const chartData = {
        datasets: [
            {
                label: "Clientes vs Ventas",

                data,

                backgroundColor: "rgba(59, 130, 246, 0.8)",
                borderColor: "rgb(37, 99, 235)",

                pointRadius: 7,
                pointHoverRadius: 10,

                pointBorderWidth: 2,
                pointBorderColor: "#ffffff",

                pointBackgroundColor: [
                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6",
                    "#06B6D4",
                ],
            },
        ],
    };

    const options = {
        responsive: true,

        maintainAspectRatio: false,

        animation: {
            duration: 1500,
        },

        plugins: {
            legend: {
                position: "top" as const,

                labels: {
                    color: "#334155",
                    font: {
                        size: 14,
                        weight: "bold" as const,
                    },
                },
            },

            tooltip: {
                backgroundColor: "#0f172a",

                titleColor: "#ffffff",
                bodyColor: "#e2e8f0",

                padding: 12,

                cornerRadius: 10,

                callbacks: {
                    label: function (context: any) {
                        return ` Clientes: ${context.parsed.x} | Ventas: $${context.parsed.y}`;
                    },
                },
            },
        },

        scales: {
            x: {
                title: {
                    display: true,
                    text: "Cantidad de clientes",

                    color: "#475569",

                    font: {
                        size: 14,
                        weight: "bold" as const,
                    },
                },

                grid: {
                    color: "rgba(148, 163, 184, 0.15)",
                },

                ticks: {
                    color: "#64748b",
                },
            },

            y: {
                title: {
                    display: true,
                    text: "Ventas mensuales",

                    color: "#475569",

                    font: {
                        size: 14,
                        weight: "bold" as const,
                    },
                },

                beginAtZero: true,

                grid: {
                    color: "rgba(148, 163, 184, 0.15)",
                },

                ticks: {
                    color: "#64748b",
                },
            },
        },
    };

    return (
        <div className="h-[400px]">
            <Scatter data={chartData} options={options} />
        </div>
    );
}