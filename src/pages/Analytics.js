import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiTrendingUp, 
  FiClock, 
  FiCheckCircle,
  FiTarget
} from 'react-icons/fi';
import StatsCard from '../components/Dashboard/StatsCard';
import ProjectProgressChart from '../components/Analytics/ProjectProgressChart';
import TeamPerformanceChart from '../components/Analytics/TeamPerformanceChart';
import TaskCompletionChart from '../components/Analytics/TaskCompletionChart';

const AnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
  overflow-y: auto;
`;

const PageHeader = styled.div`
  margin-bottom: 24px;
`;

const PageTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin: 0 0 8px 0;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: 24px;
  }
`;

const PageSubtitle = styled.p`
  font-size: 16px;
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;


const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const Analytics = () => {
  const statsData = [
    {
      title: '项目完成率',
      value: '87%',
      change: '+5%',
      changeType: 'positive',
      icon: FiTarget,
      color: '#00d4ff'
    },
    {
      title: '任务完成数',
      value: '1,234',
      change: '+156',
      changeType: 'positive',
      icon: FiCheckCircle,
      color: '#51cf66'
    },
    {
      title: '平均完成时间',
      value: '3.2天',
      change: '-0.5天',
      changeType: 'positive',
      icon: FiClock,
      color: '#ffd43b'
    },
    {
      title: '团队效率',
      value: '92%',
      change: '+3%',
      changeType: 'positive',
      icon: FiTrendingUp,
      color: '#ff6b6b'
    }
  ];

  return (
    <AnalyticsContainer>
      <PageHeader>
        <PageTitle>数据分析</PageTitle>
        <PageSubtitle>项目绩效分析和团队效率统计</PageSubtitle>
      </PageHeader>

      <StatsGrid>
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </StatsGrid>

      <ChartsGrid>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionTitle>项目进度分析</SectionTitle>
          <ProjectProgressChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <SectionTitle>团队绩效</SectionTitle>
          <TeamPerformanceChart />
        </motion.div>
      </ChartsGrid>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <SectionTitle>任务完成趋势</SectionTitle>
        <TaskCompletionChart />
      </motion.div>
    </AnalyticsContainer>
  );
};

export default Analytics;
