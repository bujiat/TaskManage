import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiClock, FiUser, FiCheckCircle } from 'react-icons/fi';

const TaskListContainer = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
`;

const TaskItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 8px;
  transition: all 0.2s ease;
  cursor: pointer;
  position: relative;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(4px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const TaskCheckbox = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid ${props => {
    switch (props.status) {
      case '进行中': return '#00d4ff';
      case '已完成': return '#51cf66';
      case '待开始': return '#a0a0a0';
      default: return '#a0a0a0';
    }
  }};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s ease;

  ${props => props.status === '已完成' && `
    background: #51cf66;
    border-color: #51cf66;
  `}
`;

const TaskContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const TaskTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.theme.colors.text};
  line-height: 1.4;
`;

const TaskProject = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const TaskMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const PriorityFlag = styled.div`
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 6px solid ${props => {
    switch (props.priority) {
      case 'high': return '#ff6b6b';
      case 'medium': return '#ffd43b';
      case 'low': return '#51cf66';
      default: return '#a0a0a0';
    }
  }};
  transform: rotate(45deg);
`;

const StatusBadge = styled.div`
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case '进行中': return 'rgba(0, 212, 255, 0.2)';
      case '已完成': return 'rgba(81, 207, 102, 0.2)';
      case '待开始': return 'rgba(160, 160, 160, 0.2)';
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case '进行中': return '#00d4ff';
      case '已完成': return '#51cf66';
      case '待开始': return '#a0a0a0';
      default: return '#ffffff';
    }
  }};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${props => props.theme.colors.textSecondary};
`;

const TaskList = ({ tasks }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <TaskListContainer>
        <EmptyState>
          <FiCheckCircle size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <div>暂无待办任务</div>
        </EmptyState>
      </TaskListContainer>
    );
  }

  return (
    <TaskListContainer>
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <TaskCheckbox status={task.status}>
            {task.status === '已完成' && <FiCheckCircle size={12} color="white" />}
          </TaskCheckbox>
          
          <TaskContent>
            <TaskTitle>{task.title}</TaskTitle>
            <TaskProject>{task.project}</TaskProject>
            <TaskMeta>
              <MetaItem>
                <FiUser size={12} />
                {task.assignee}
              </MetaItem>
              <MetaItem>
                <FiClock size={12} />
                {task.dueDate}
              </MetaItem>
              <PriorityFlag priority={task.priority} />
            </TaskMeta>
          </TaskContent>
          
          <StatusBadge status={task.status}>
            {task.status}
          </StatusBadge>
        </TaskItem>
      ))}
    </TaskListContainer>
  );
};

export default TaskList;
