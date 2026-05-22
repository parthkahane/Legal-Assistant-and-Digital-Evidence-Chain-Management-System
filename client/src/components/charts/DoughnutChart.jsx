import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ data, title }) => {
  const options = {
    responsive: true, maintainAspectRatio: false, cutout: '65%',
    plugins: { legend: { position: 'bottom', labels: { color: 'var(--text-secondary)', font: { family: 'Inter', size: 12 }, padding: 16 } }, title: { display: true, text: title, color: 'var(--text-primary)', font: { size: 14, weight: '600', family: 'Inter' } } },
  };
  return <div className="h-64"><Doughnut data={data} options={options} /></div>;
};
export default DoughnutChart;
