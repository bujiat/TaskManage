import React from 'react';
import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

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

const ProjectProgressChart = () => {
  const data = [
    { name: '智能客服系统', 完成率: 75, 计划进度: 80 },
    { name: '移动端应用', 完成率: 45, 计划进度: 50 },
    { name: '数据分析平台', 完成率: 90, 计划进度: 85 },
    { name: '用户管理系统', 完成率: 100, 计划进度: 100 },
    { name: 'API网关', 完成率: 60, 计划进度: 70 },
    { name: '监控系统', 完成率: 30, 计划进度: 40 }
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

  const getBarColor = (value, planned) => {
    if (value >= planned) return '#51cf66';
    if (value >= planned * 0.8) return '#ffd43b';
    return '#ff6b6b';
  };

  return (
    <ChartContainer>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="name" 
            stroke="#a0a0a0"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            stroke="#a0a0a0"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltipComponent />} />
          <Bar dataKey="完成率" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.完成率, entry.计划进度)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default ProjectProgressChart;
