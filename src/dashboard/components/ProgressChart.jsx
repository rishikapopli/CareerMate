import { useState, useRef, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './ProgressChart.css';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, Filler
);

const views = [
  { key: 'overview', label: 'Overview' },
  { key: 'questions', label: 'Questions' },
  { key: 'accuracy', label: 'Accuracy' },
  { key: 'time', label: 'Time' },
];

function getChartColors() {
  const style = getComputedStyle(document.documentElement);
  return {
    primary: style.getPropertyValue('--chart-primary').trim() || '#E6C35C',
    primaryRgb: style.getPropertyValue('--chart-primary-rgb').trim() || '230, 195, 92',
    fill: style.getPropertyValue('--chart-fill').trim() || 'rgba(230, 195, 92, 0.16)',
    grid: style.getPropertyValue('--chart-grid').trim() || 'rgba(255, 255, 255, 0.06)',
    axis: style.getPropertyValue('--chart-axis').trim() || 'rgba(255, 255, 255, 0.12)',
    text: style.getPropertyValue('--chart-text').trim() || '#B8B8B8',
    tooltipBg: style.getPropertyValue('--chart-tooltip-bg').trim() || 'rgba(12, 12, 12, 0.94)',
    tooltipText: style.getPropertyValue('--chart-tooltip-text').trim() || '#f0f0f0',
    tooltipBorder: style.getPropertyValue('--chart-tooltip-border').trim() || 'rgba(212, 175, 55, 0.25)',
    barBg: style.getPropertyValue('--chart-bar-bg').trim() || 'rgba(230, 195, 92, 0.55)',
  };
}

export default function ProgressChart({ data }) {
  const [view, setView] = useState('overview');
  const [range, setRange] = useState('week');
  const chartRef = useRef(null);
  const colors = useMemo(() => getChartColors(), [view]);

  const chartData = {
    labels: data.labels,
    datasets: view === 'overview'
      ? [
          {
            label: 'Questions',
            data: data.questions,
            backgroundColor: colors.barBg,
            borderRadius: 6,
            barPercentage: 0.6,
            yAxisID: 'y',
          },
          {
            label: 'Accuracy %',
            data: data.accuracy,
            type: 'line',
            borderColor: colors.primary,
            backgroundColor: colors.fill,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: colors.primary,
            pointBorderColor: colors.primary,
            borderWidth: 2.5,
            yAxisID: 'y1',
          },
        ]
      : view === 'questions'
      ? [{
          label: 'Questions',
          data: data.questions,
          backgroundColor: colors.barBg,
          borderRadius: 6,
          barPercentage: 0.6,
        }]
      : view === 'accuracy'
      ? [{
          label: 'Accuracy %',
          data: data.accuracy,
          type: 'line',
          borderColor: colors.primary,
          backgroundColor: colors.fill,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: colors.primary,
          pointBorderColor: colors.primary,
          borderWidth: 2.5,
        }]
      : [{
          label: 'Minutes',
          data: data.time,
          backgroundColor: colors.barBg,
          borderRadius: 6,
          barPercentage: 0.6,
        }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: colors.tooltipBg,
        titleColor: colors.tooltipText,
        bodyColor: colors.tooltipText,
        borderColor: colors.tooltipBorder,
        borderWidth: 1,
        cornerRadius: 10,
        padding: { top: 10, bottom: 10, left: 14, right: 14 },
        titleFont: { family: 'Inter', size: 13, weight: '600' },
        bodyFont: { family: 'Inter', size: 12 },
        boxPadding: 4,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: colors.text,
          font: { size: 11, family: 'Inter' },
        },
        border: { display: false },
      },
      y: {
        position: 'left',
        grid: { color: colors.grid, drawBorder: false },
        ticks: {
          color: colors.text,
          font: { size: 11, family: 'Inter' },
        },
        border: { display: false },
      },
      ...(view === 'overview'
        ? {
            y1: {
              position: 'right',
              min: 0,
              max: 100,
              grid: { display: false },
              ticks: {
                color: colors.text,
                font: { size: 11, family: 'Inter' },
                callback: (v) => v + '%',
              },
              border: { display: false },
            },
          }
        : {}),
    },
  };

  return (
    <div className="progress-chart">
      <div className="progress-chart__header">
        <h3>Weekly Preparation Progress</h3>
        <div className="progress-chart__range">
          <button
            className={range === 'week' ? 'active' : ''}
            onClick={() => setRange('week')}
          >
            Week
          </button>
          <button
            className={range === 'month' ? 'active' : ''}
            onClick={() => setRange('month')}
          >
            Month
          </button>
        </div>
      </div>

      <div className="progress-chart__views">
        {views.map((v) => (
          <button
            key={v.key}
            className={`progress-chart__view ${view === v.key ? 'active' : ''}`}
            onClick={() => setView(v.key)}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="progress-chart__canvas">
        <Bar ref={chartRef} data={chartData} options={options} />
      </div>
    </div>
  );
}
