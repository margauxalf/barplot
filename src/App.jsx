import * as d3 from "d3";
import "./App.css";
import { useState } from "react";

const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  { country: "United Kingdom", students: 21 },
  { country: "Germany", students: 20 },
  { country: "Switzerland", students: 13 },
  { country: "Spain", students: 10 },
  { country: "Netherlands", students: 9 },
  { country: "India", students: 9 },
  { country: "Singapore", students: 8 },
  { country: "Ireland", students: 8 },
  { country: "Sweden", students: 7 },
  { country: "Australia", students: 7 },
  { country: "Canada", students: 6 },
  { country: "Finland", students: 5 },
  { country: "Mexico", students: 4 },
  { country: "Brazil", students: 4 },
  { country: "Saudi Arabia", students: 3 },
  { country: "Romania", students: 3 },
  { country: "Philippines", students: 3 },
  { country: "New Zealand", students: 3 },
];

// Dimensions
const width = 800;
const height = 600;
const margin = { top: 10, right: 30, bottom: 45, left: 105 };

const barColor = "#68ab8b";

export const Barplot = ({ data }) => {
  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([margin.top, height - margin.bottom])
    .padding(0.5);

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.students)])
    .range([margin.left, width - margin.right]);

  const barHeight = yScale.bandwidth();
  const markers = [20, 40, 60];
  const [hovered, setHovered] = useState(null);

  // Return using React
  return (
    <svg width={width} height={height}>
      {markers.map((m) => (
        <g key={m}>
          <line
            x1={xScale(m)}
            x2={xScale(m)}
            y1={margin.top}
            y2={height - margin.bottom}
            stroke="currentColor"
            strokeOpacity={0.3}
            strokeDasharray="3 3"
          />
          <text
            x={xScale(m)}
            y={height - margin.bottom + 14}
            textAnchor="middle"
            fontSize={10}
            fill="currentColor"
          >
            {m}
          </text>
        </g>
      ))}

      <text
        x={width / 2}
        y={height - 6}
        textAnchor="middle"
        fontSize={11}
        fill="currentColor"
      >
        Number of students
      </text>

      {data.map((d) => {
        const y = yScale(d.country);
        const barWidth = xScale(d.students) - xScale(0);

        return (
          <g key={d.country}>
            <text
              x={margin.left - 6}
              y={y + barHeight / 2}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={11}
              fill="currentColor"
            >
              {d.country}
            </text>

            {/* Bar */}
            <rect
              x={xScale(0)}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={hovered === d.country ? "#f4b074" : barColor}
              onMouseEnter={() => setHovered(d.country)}
              onMouseLeave={() => setHovered(null)}
              opacity={0.8}
            >
              <title>{d.students} students</title>
            </rect>

            {/* Value label */}
            {hovered === d.country && (
              <text
                x={xScale(d.students) + 4}
                y={y + barHeight / 2}
                dominantBaseline="middle"
                fontSize={10}
                fill="currentColor"
              >
                {d.students}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

function App() {
  return (
    <div className="chart-container">
      <h1>D3 loves React</h1>
      <h3>Number of students enrolled, by country</h3>
      <Barplot data={data} />
      <p className="total">
        232 students across 20 countries. Created as part of D3 loves React
        course.{" "}
      </p>
    </div>
  );
}

export default App;
