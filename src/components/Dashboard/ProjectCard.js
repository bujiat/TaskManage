import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiMoreVertical } from 'react-icons/fi';

const Card = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(0, 212, 255, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const ProjectInfo = styled.div`
  flex: 1;
`;

const ProjectName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin-bottom: 4px;
`;

const Department = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
  background: rgba(255, 255, 255, 0.1);
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-block;
`;

const MoreButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.text};
  }
`;

const ProgressSection = styled.div`
  margin-bottom: 16px;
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
`;

const ProgressValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.theme.colors.primary};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.progress}%;
  background: linear-gradient(90deg, #00d4ff, #0099cc);
  border-radius: 3px;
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
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const ProjectMeta = styled.div`
  display: flex;
  align-items: center;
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
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case '进行中': return 'rgba(0, 212, 255, 0.2)';
      case '即将完成': return 'rgba(81, 207, 102, 0.2)';
      case '已完成': return 'rgba(255, 107, 107, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case '进行中': return '#00d4ff';
      case '即将完成': return '#51cf66';
      case '已完成': return '#ff6b6b';
      default: return '#ffffff';
    }
  }};
  border: 1px solid ${props => {
    switch (props.status) {
      case '进行中': return 'rgba(0, 212, 255, 0.3)';
      case '即将完成': return 'rgba(81, 207, 102, 0.3)';
      case '已完成': return 'rgba(255, 107, 107, 0.3)';
      default: return 'rgba(255, 255, 255, 0.2)';
    }
  }};
`;

const PriorityIndicator = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => {
    switch (props.priority) {
      case 'high': return '#ff6b6b';
      case 'medium': return '#ffd43b';
      case 'low': return '#51cf66';
      default: return '#a0a0a0';
    }
  }};
`;

const ProjectCard = ({ project }) => {
  return (
    <Card
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <CardHeader>
        <ProjectInfo>
          <ProjectName>{project.name}</ProjectName>
          <Department>{project.department}</Department>
        </ProjectInfo>
        <MoreButton>
          <FiMoreVertical size={16} />
        </MoreButton>
      </CardHeader>

      <ProgressSection>
        <ProgressHeader>
          <ProgressLabel>完成进度</ProgressLabel>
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
            {project.members}人
          </MetaItem>
          <MetaItem>
            <FiCalendar size={14} />
            {project.deadline}
          </MetaItem>
          <MetaItem>
            <PriorityIndicator priority={project.priority} />
            {project.priority === 'high' ? '高' : project.priority === 'medium' ? '中' : '低'}优先级
          </MetaItem>
        </ProjectMeta>
        <StatusBadge status={project.status}>
          {project.status}
        </StatusBadge>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
