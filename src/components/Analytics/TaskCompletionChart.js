import React from 'react';
import styled from 'styled-components';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const ChartContainer = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  height: 400px;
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

const TaskCompletionChart = () => {
  const data = [
    { name: '1月', 完成任务: 45, 新增任务: 50, 完成率: 90 },
    { name: '2月', 完成任务: 52, 新增任务: 48, 完成率: 108 },
    { name: '3月', 完成任务: 38, 新增任务: 55, 完成率: 69 },
    { name: '4月', 完成任务: 61, 新增任务: 42, 完成率: 145 },
    { name: '5月', 完成任务: 48, 新增任务: 50, 完成率: 96 },
    { name: '6月', 完成任务: 55, 新增任务: 45, 完成率: 122 },
    { name: '7月', 完成任务: 42, 新增任务: 60, 完成率: 70 }
  ];

  const CustomTooltipComponent = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <CustomTooltip>
          <TooltipLabel>{label}</TooltipLabel>
          {payload.map((entry, index) => (
            <TooltipValue key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </TooltipValue>
          ))}
        </CustomTooltip>
      );
    }
    return null;
  };

  return (
    <ChartContainer>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#51cf66" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#51cf66" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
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
          />
          <Tooltip content={<CustomTooltipComponent />} />
          <Area
            type="monotone"
            dataKey="完成任务"
            stroke="#51cf66"
            fill="url(#colorCompleted)"
            strokeWidth={2}
            dot={{ fill: '#51cf66', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#51cf66', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="新增任务"
            stroke="#00d4ff"
            fill="url(#colorNew)"
            strokeWidth={2}
            dot={{ fill: '#00d4ff', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#00d4ff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default TaskCompletionChart;
