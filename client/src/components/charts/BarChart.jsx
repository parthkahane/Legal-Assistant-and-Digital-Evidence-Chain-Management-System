import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ data, title }) => {
  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, title: { display: true, text: title, color: 'var(--text-primary)', font: { size: 14, weight: '600', family: 'Inter' } } },
    scales: { y: { beginAtZero: true, ticks: { color: 'var(--text-muted)' }, grid: { color: 'rgba(148,163,184,0.1)' } }, x: { ticks: { color: 'var(--text-muted)' }, grid: { display: false } } },
  };
  return <div className="h-64"><Bar data={data} options={options} /></div>;
};
export default BarChart;
