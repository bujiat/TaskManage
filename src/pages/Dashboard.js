import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiTrendingUp, 
  FiUsers, 
  FiCheckCircle,
  FiCalendar,
  FiTarget
} from 'react-icons/fi';
import StatsCard from '../components/Dashboard/StatsCard';
import ProjectCard from '../components/Dashboard/ProjectCard';
import TaskList from '../components/Dashboard/TaskList';
import ProgressChart from '../components/Dashboard/ProgressChart';
import RecentActivity from '../components/Dashboard/RecentActivity';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-height: 100%;
  padding-bottom: 24px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    gap: 20px;
    padding-bottom: 20px;
  }
`;

const WelcomeSection = styled(motion.div)`
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(0, 153, 204, 0.15) 100%);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 20px;
  padding: 40px;
  position: relative;
  overflow: hidden;
  margin-bottom: 32px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.08) 50%, transparent 70%);
    animation: shimmer 3s infinite;
  }

  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: float 6s ease-in-out infinite;
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 24px;
    margin-bottom: 24px;
  }
`;

const WelcomeContent = styled.div`
  position: relative;
  z-index: 1;
`;

const WelcomeTitle = styled.h1`
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 12px;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
  letter-spacing: -0.5px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: 28px;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 24px;
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: 18px;
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 32px;
  line-height: 1.6;
  opacity: 0.9;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: 16px;
    margin-bottom: 24px;
  }
`;

const QuickActions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const QuickActionButton = styled.button`
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 14px;
  padding: 14px 28px;
  color: ${props => props.theme.colors.text};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(0, 212, 255, 0.15);
    border-color: ${props => props.theme.colors.primary};
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 212, 255, 0.2);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 32px;

  @media (max-width: ${props => props.theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
  color: ${props => props.theme.colors.text};
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;

  @media (max-width: ${props => props.theme.breakpoints.desktop}) {
    gap: 24px;
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    gap: 20px;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    gap: 24px;
  }
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    gap: 24px;
  }
`;

const Dashboard = () => {
  const statsData = [
    {
      title: '进行中项目',
      value: '12',
      change: '+2',
      changeType: 'positive',
      icon: FiTarget,
      color: '#00d4ff'
    },
    {
      title: '团队成员',
      value: '48',
      change: '+5',
      changeType: 'positive',
      icon: FiUsers,
      color: '#51cf66'
    },
    {
      title: '待完成任务',
      value: '156',
      change: '-12',
      changeType: 'negative',
      icon: FiCheckCircle,
      color: '#ffd43b'
    },
    {
      title: '本月完成率',
      value: '87%',
      change: '+5%',
      changeType: 'positive',
      icon: FiTrendingUp,
      color: '#ff6b6b'
    }
  ];

  const recentProjects = [
    {
      id: 1,
      name: '智能客服系统',
      department: '技术部',
      progress: 75,
      status: '进行中',
      deadline: '2024-02-15',
      priority: 'high',
      members: 8
    },
    {
      id: 2,
      name: '移动端应用开发',
      department: '产品部',
      progress: 45,
      status: '进行中',
      deadline: '2024-03-01',
      priority: 'medium',
      members: 6
    },
    {
      id: 3,
      name: '数据分析平台',
      department: '技术部',
      progress: 90,
      status: '即将完成',
      deadline: '2024-01-30',
      priority: 'high',
      members: 5
    }
  ];

  const recentTasks = [
    {
      id: 1,
      title: '完成用户界面设计',
      project: '智能客服系统',
      assignee: '李四',
      dueDate: '2024-01-25',
      priority: 'high',
      status: '进行中'
    },
    {
      id: 2,
      title: '数据库架构设计',
      project: '数据分析平台',
      assignee: '王五',
      dueDate: '2024-01-28',
      priority: 'medium',
      status: '待开始'
    },
    {
      id: 3,
      title: 'API接口开发',
      project: '移动端应用开发',
      assignee: '赵六',
      dueDate: '2024-02-01',
      priority: 'high',
      status: '进行中'
    }
  ];

  return (
    <DashboardContainer>
      <WelcomeSection
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <WelcomeContent>
          <WelcomeTitle>欢迎回来，张三！</WelcomeTitle>
          <WelcomeSubtitle>
            今天是 2024年1月20日，您有 3 个项目正在进行中，12 个任务待处理。让我们一起高效完成今天的工作吧！
          </WelcomeSubtitle>
          <QuickActions>
            <QuickActionButton>
              <FiCalendar size={16} />
              创建新项目
            </QuickActionButton>
            <QuickActionButton>
              <FiTarget size={16} />
              分配任务
            </QuickActionButton>
            <QuickActionButton>
              <FiUsers size={16} />
              团队管理
            </QuickActionButton>
          </QuickActions>
        </WelcomeContent>
      </WelcomeSection>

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

      <ContentGrid>
        <LeftColumn>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SectionTitle>项目进度概览</SectionTitle>
            <ProgressChart />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <SectionTitle>最近项目</SectionTitle>
            {recentProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </LeftColumn>

        <RightColumn>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <SectionTitle>待办任务</SectionTitle>
            <TaskList tasks={recentTasks} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <SectionTitle>最近活动</SectionTitle>
            <RecentActivity />
          </motion.div>
        </RightColumn>
      </ContentGrid>
    </DashboardContainer>
  );
};

export default Dashboard;
