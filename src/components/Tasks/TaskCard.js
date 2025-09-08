import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiUser, 
  FiCalendar, 
  FiMoreVertical,
  FiAlertCircle
} from 'react-icons/fi';

const Card = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(0, 212, 255, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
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
  gap: 20px;
  padding: 16px 20px;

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
  margin-bottom: 12px;
`;

const TaskInfo = styled.div`
  flex: 1;
`;

const TaskTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin-bottom: 6px;
  line-height: 1.3;
`;

const TaskDescription = styled.p`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.4;
  margin-bottom: 12px;
`;

const TaskProject = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.primary};
  background: rgba(0, 212, 255, 0.2);
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-block;
  margin-bottom: 12px;
`;

const TaskTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
`;

const Tag = styled.span`
  background: rgba(255, 255, 255, 0.1);
  color: ${props => props.theme.colors.textSecondary};
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
`;

const MoreButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.text};
  }
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

const TaskMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const StatusBadge = styled.div`
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'todo': return 'rgba(160, 160, 160, 0.2)';
      case 'in-progress': return 'rgba(0, 212, 255, 0.2)';
      case 'review': return 'rgba(255, 212, 59, 0.2)';
      case 'done': return 'rgba(81, 207, 102, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'todo': return '#a0a0a0';
      case 'in-progress': return '#00d4ff';
      case 'review': return '#ffd43b';
      case 'done': return '#51cf66';
      default: return '#ffffff';
    }
  }};
  border: 1px solid ${props => {
    switch (props.status) {
      case 'todo': return 'rgba(160, 160, 160, 0.3)';
      case 'in-progress': return 'rgba(0, 212, 255, 0.3)';
      case 'review': return 'rgba(255, 212, 59, 0.3)';
      case 'done': return 'rgba(81, 207, 102, 0.3)';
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

const ListContent = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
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
  gap: 16px;
  margin-top: 8px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-wrap: wrap;
    gap: 12px;
  }
`;

const getStatusText = (status) => {
  switch (status) {
    case 'todo': return '待开始';
    case 'in-progress': return '进行中';
    case 'review': return '待审核';
    case 'done': return '已完成';
    default: return status;
  }
};

const getPriorityText = (priority) => {
  switch (priority) {
    case 'high': return '高';
    case 'medium': return '中';
    case 'low': return '低';
    default: return priority;
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('zh-CN');
};

const isOverdue = (dueDate) => {
  return new Date(dueDate) < new Date();
};

const TaskCard = ({ task, listView = false }) => {
  const CardComponent = listView ? ListCard : Card;
  const overdue = isOverdue(task.dueDate);

  if (listView) {
    return (
      <CardComponent
        priority={task.priority}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <ListContent>
          <ListInfo>
            <TaskTitle>{task.title}</TaskTitle>
            <TaskDescription>{task.description}</TaskDescription>
            <ListMeta>
              <MetaItem>
                <FiUser size={14} />
                {task.assignee}
              </MetaItem>
              <MetaItem>
                <FiCalendar size={14} />
                {formatDate(task.dueDate)}
                {overdue && <FiAlertCircle size={12} color="#ff6b6b" />}
              </MetaItem>
              <MetaItem>
                <PriorityIndicator priority={task.priority} />
                {getPriorityText(task.priority)}优先级
              </MetaItem>
              <TaskProject>{task.project}</TaskProject>
            </ListMeta>
          </ListInfo>
          
          <StatusBadge status={task.status}>
            {getStatusText(task.status)}
          </StatusBadge>
        </ListContent>
      </CardComponent>
    );
  }

  return (
    <CardComponent
      priority={task.priority}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <CardHeader>
        <TaskInfo>
          <TaskTitle>{task.title}</TaskTitle>
          <TaskDescription>{task.description}</TaskDescription>
          <TaskProject>{task.project}</TaskProject>
          <TaskTags>
            {task.tags.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </TaskTags>
        </TaskInfo>
        <MoreButton>
          <FiMoreVertical size={16} />
        </MoreButton>
      </CardHeader>

      <CardFooter>
        <TaskMeta>
          <MetaItem>
            <FiUser size={14} />
            {task.assignee}
          </MetaItem>
          <MetaItem>
            <FiCalendar size={14} />
            {formatDate(task.dueDate)}
            {overdue && <FiAlertCircle size={12} color="#ff6b6b" />}
          </MetaItem>
          <MetaItem>
            <PriorityIndicator priority={task.priority} />
            {getPriorityText(task.priority)}
          </MetaItem>
        </TaskMeta>
        <StatusBadge status={task.status}>
          {getStatusText(task.status)}
        </StatusBadge>
      </CardFooter>
    </CardComponent>
  );
};

export default TaskCard;
