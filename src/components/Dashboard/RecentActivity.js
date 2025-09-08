import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiUser, FiCheckCircle, FiPlus, FiEdit, FiMessageCircle } from 'react-icons/fi';

const ActivityContainer = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
`;

const ActivityItem = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${props => props.bgColor};
  color: ${props => props.color};
`;

const ActivityContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ActivityText = styled.div`
  font-size: 14px;
  color: ${props => props.theme.colors.text};
  line-height: 1.4;
`;

const ActivityTime = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
`;

const ActivityUser = styled.span`
  font-weight: 600;
  color: ${props => props.theme.colors.primary};
`;

const ActivityAction = styled.span`
  font-weight: 500;
  color: ${props => props.theme.colors.text};
`;

const ActivityTarget = styled.span`
  color: ${props => props.theme.colors.textSecondary};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${props => props.theme.colors.textSecondary};
`;

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'task_completed',
      user: '李四',
      action: '完成了任务',
      target: '用户界面设计',
      time: '2分钟前',
      icon: FiCheckCircle,
      bgColor: 'rgba(81, 207, 102, 0.2)',
      color: '#51cf66'
    },
    {
      id: 2,
      type: 'project_created',
      user: '张三',
      action: '创建了新项目',
      target: '数据分析平台',
      time: '1小时前',
      icon: FiPlus,
      bgColor: 'rgba(0, 212, 255, 0.2)',
      color: '#00d4ff'
    },
    {
      id: 3,
      type: 'task_assigned',
      user: '王五',
      action: '分配了任务',
      target: 'API接口开发',
      time: '3小时前',
      icon: FiUser,
      bgColor: 'rgba(255, 107, 107, 0.2)',
      color: '#ff6b6b'
    },
    {
      id: 4,
      type: 'project_updated',
      user: '赵六',
      action: '更新了项目',
      target: '移动端应用开发',
      time: '5小时前',
      icon: FiEdit,
      bgColor: 'rgba(255, 212, 59, 0.2)',
      color: '#ffd43b'
    },
    {
      id: 5,
      type: 'comment_added',
      user: '李四',
      action: '添加了评论',
      target: '智能客服系统',
      time: '1天前',
      icon: FiMessageCircle,
      bgColor: 'rgba(160, 160, 160, 0.2)',
      color: '#a0a0a0'
    }
  ];

  if (!activities || activities.length === 0) {
    return (
      <ActivityContainer>
        <EmptyState>
          <FiMessageCircle size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <div>暂无最近活动</div>
        </EmptyState>
      </ActivityContainer>
    );
  }

  return (
    <ActivityContainer>
      {activities.map((activity, index) => (
        <ActivityItem
          key={activity.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <ActivityIcon bgColor={activity.bgColor} color={activity.color}>
            <activity.icon size={16} />
          </ActivityIcon>
          
          <ActivityContent>
            <ActivityText>
              <ActivityUser>{activity.user}</ActivityUser>
              <ActivityAction> {activity.action}</ActivityAction>
              <ActivityTarget> {activity.target}</ActivityTarget>
            </ActivityText>
            <ActivityTime>{activity.time}</ActivityTime>
          </ActivityContent>
        </ActivityItem>
      ))}
    </ActivityContainer>
  );
};

export default RecentActivity;
