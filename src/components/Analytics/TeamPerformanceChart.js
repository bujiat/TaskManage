import React from 'react';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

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

const LegendContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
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

const TeamPerformanceChart = () => {
  const data = [
    { name: '优秀', value: 35, color: '#51cf66' },
    { name: '良好', value: 45, color: '#00d4ff' },
    { name: '一般', value: 15, color: '#ffd43b' },
    { name: '待改进', value: 5, color: '#ff6b6b' }
  ];

  const CustomTooltipComponent = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <CustomTooltip>
          <TooltipLabel>{data.name}</TooltipLabel>
          <TooltipValue>{data.value}%</TooltipValue>
        </CustomTooltip>
      );
    }
    return null;
  };

  return (
    <ChartContainer>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={120}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltipComponent />} />
        </PieChart>
      </ResponsiveContainer>
      
      <LegendContainer>
        {data.map((item, index) => (
          <LegendItem key={index}>
            <LegendColor color={item.color} />
            {item.name}: {item.value}%
          </LegendItem>
        ))}
      </LegendContainer>
    </ChartContainer>
  );
};

export default TeamPerformanceChart;
