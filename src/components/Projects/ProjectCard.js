import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiUsers, 
  FiCalendar, 
  FiDollarSign, 
  FiMoreVertical
} from 'react-icons/fi';

const Card = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(0, 212, 255, 0.3);
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => {
      switch (props.priority) {
        case 'high': return '#ff6b6b';
        case 'medium': return '#ffd43b';
        case 'low': return '#51cf66';
        default: return '#a0a0a0';
      }
    }};
  }
`;

const ListCard = styled(Card)`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 24px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
`;

const ProjectInfo = styled.div`
  flex: 1;
`;

const ProjectName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin-bottom: 8px;
  line-height: 1.3;
`;

const ProjectDescription = styled.p`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.5;
  margin-bottom: 12px;
`;

const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const Tag = styled.span`
  background: rgba(0, 212, 255, 0.2);
  color: ${props => props.theme.colors.primary};
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
`;

const MoreButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.text};
  }
`;

const ProgressSection = styled.div`
  margin-bottom: 20px;
`;

const ProgressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const ProgressLabel = styled.span`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
  font-weight: 500;
`;

const ProgressValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.theme.colors.primary};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.progress}%;
  background: linear-gradient(90deg, #00d4ff, #0099cc);
  border-radius: 4px;
  transition: width 0.3s ease;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`;

const ProjectMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  flex: 1;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const StatusBadge = styled.div`
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case '进行中': return 'rgba(0, 212, 255, 0.2)';
      case '即将完成': return 'rgba(81, 207, 102, 0.2)';
      case '已完成': return 'rgba(255, 107, 107, 0.2)';
      case '已暂停': return 'rgba(255, 212, 59, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case '进行中': return '#00d4ff';
      case '即将完成': return '#51cf66';
      case '已完成': return '#ff6b6b';
      case '已暂停': return '#ffd43b';
      default: return '#ffffff';
    }
  }};
  border: 1px solid ${props => {
    switch (props.status) {
      case '进行中': return 'rgba(0, 212, 255, 0.3)';
      case '即将完成': return 'rgba(81, 207, 102, 0.3)';
      case '已完成': return 'rgba(255, 107, 107, 0.3)';
      case '已暂停': return 'rgba(255, 212, 59, 0.3)';
      default: return 'rgba(255, 255, 255, 0.2)';
    }
  }};
`;

const ListContent = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;

const ListInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ListMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 8px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-wrap: wrap;
    gap: 16px;
  }
`;

const ProjectCard = ({ project, listView = false }) => {
  const CardComponent = listView ? ListCard : Card;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };

  if (listView) {
    return (
      <CardComponent
        priority={project.priority}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <ListContent>
          <ListInfo>
            <ProjectName>{project.name}</ProjectName>
            <ProjectDescription>{project.description}</ProjectDescription>
            <ListMeta>
              <MetaItem>
                <FiUsers size={14} />
                {project.manager}
              </MetaItem>
              <MetaItem>
                <FiUsers size={14} />
                {project.members}人
              </MetaItem>
              <MetaItem>
                <FiCalendar size={14} />
                {formatDate(project.startDate)} - {formatDate(project.endDate)}
              </MetaItem>
              <MetaItem>
                <FiDollarSign size={14} />
                {formatCurrency(project.budget)}
              </MetaItem>
            </ListMeta>
          </ListInfo>
          
          <ProgressSection>
            <ProgressHeader>
              <ProgressLabel>进度</ProgressLabel>
              <ProgressValue>{project.progress}%</ProgressValue>
            </ProgressHeader>
            <ProgressBar>
              <ProgressFill progress={project.progress} />
            </ProgressBar>
          </ProgressSection>
          
          <StatusBadge status={project.status}>
            {project.status}
          </StatusBadge>
        </ListContent>
      </CardComponent>
    );
  }

  return (
    <CardComponent
      priority={project.priority}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <CardHeader>
        <ProjectInfo>
          <ProjectName>{project.name}</ProjectName>
          <ProjectDescription>{project.description}</ProjectDescription>
          <ProjectTags>
            {project.tags.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </ProjectTags>
        </ProjectInfo>
        <MoreButton>
          <FiMoreVertical size={16} />
        </MoreButton>
      </CardHeader>

      <ProgressSection>
        <ProgressHeader>
          <ProgressLabel>项目进度</ProgressLabel>
          <ProgressValue>{project.progress}%</ProgressValue>
        </ProgressHeader>
        <ProgressBar>
          <ProgressFill progress={project.progress} />
        </ProgressBar>
      </ProgressSection>

      <CardFooter>
        <ProjectMeta>
          <MetaItem>
            <FiUsers size={14} />
            {project.manager}
          </MetaItem>
          <MetaItem>
            <FiUsers size={14} />
            {project.members}人
          </MetaItem>
          <MetaItem>
            <FiCalendar size={14} />
            {formatDate(project.endDate)}
          </MetaItem>
          <MetaItem>
            <FiDollarSign size={14} />
            {formatCurrency(project.budget)}
          </MetaItem>
        </ProjectMeta>
        <StatusBadge status={project.status}>
          {project.status}
        </StatusBadge>
      </CardFooter>
    </CardComponent>
  );
};

export default ProjectCard;
