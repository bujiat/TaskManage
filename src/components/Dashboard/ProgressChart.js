import React from 'react';
import styled from 'styled-components';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const ChartContainer = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  height: 300px;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const ChartTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const ChartLegend = styled.div`
  display: flex;
  gap: 16px;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const LegendColor = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: ${props => props.color};
`;

const CustomTooltip = styled.div`
  background: rgba(26, 26, 26, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
`;

const TooltipLabel = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 4px;
`;

const TooltipValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const ProgressChart = () => {
  const data = [
    { name: '1月', 完成率: 65, 计划进度: 70 },
    { name: '2月', 完成率: 72, 计划进度: 75 },
    { name: '3月', 完成率: 78, 计划进度: 80 },
    { name: '4月', 完成率: 82, 计划进度: 85 },
    { name: '5月', 完成率: 87, 计划进度: 90 },
    { name: '6月', 完成率: 85, 计划进度: 95 },
    { name: '7月', 完成率: 90, 计划进度: 100 },
  ];

  const CustomTooltipComponent = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <CustomTooltip>
          <TooltipLabel>{label}</TooltipLabel>
          {payload.map((entry, index) => (
            <TooltipValue key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </TooltipValue>
          ))}
        </CustomTooltip>
      );
    }
    return null;
  };

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>项目进度趋势</ChartTitle>
        <ChartLegend>
          <LegendItem>
            <LegendColor color="#00d4ff" />
            实际完成率
          </LegendItem>
          <LegendItem>
            <LegendColor color="#51cf66" />
            计划进度
          </LegendItem>
        </ChartLegend>
      </ChartHeader>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#51cf66" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#51cf66" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="name" 
            stroke="#a0a0a0"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#a0a0a0"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltipComponent />} />
          <Area
            type="monotone"
            dataKey="完成率"
            stroke="#00d4ff"
            fill="url(#colorActual)"
            strokeWidth={2}
            dot={{ fill: '#00d4ff', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#00d4ff', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="计划进度"
            stroke="#51cf66"
            fill="url(#colorPlanned)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#51cf66', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#51cf66', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default ProgressChart;
