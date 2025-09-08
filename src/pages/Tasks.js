import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { 
  FiPlus, 
  FiSearch, 
  FiFilter, 
  FiGrid, 
  FiList
} from 'react-icons/fi';
import TaskCard from '../components/Tasks/TaskCard';
import TaskModal from '../components/Tasks/TaskModal';

const TasksContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
  overflow-y: auto;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
`;

const PageTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin: 0;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: 24px;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: space-between;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 12px 16px 12px 48px;
  color: ${props => props.theme.colors.text};
  font-size: 14px;
  width: 300px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    width: 200px;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    width: 150px;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  color: ${props => props.theme.colors.textSecondary};
  pointer-events: none;
`;

const FilterButton = styled.button`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 12px 16px;
  color: ${props => props.theme.colors.text};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: ${props => props.theme.colors.primary};
  }
`;

const CreateButton = styled.button`
  background: ${props => props.theme.colors.gradient};
  border: none;
  border-radius: 12px;
  padding: 12px 24px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 212, 255, 0.3);
  }
`;

const ViewToggle = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 4px;
`;

const ViewButton = styled.button`
  background: ${props => props.active ? 'rgba(0, 212, 255, 0.2)' : 'transparent'};
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.textSecondary};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.text};
  }
`;

const KanbanBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  min-height: 600px;
`;

const KanbanColumn = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 20px;
  min-height: 600px;
`;

const ColumnHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const ColumnTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TaskCount = styled.span`
  background: rgba(255, 255, 255, 0.1);
  color: ${props => props.theme.colors.textSecondary};
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 500px;
`;

const TaskItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 16px;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(0, 212, 255, 0.3);
    transform: translateY(-2px);
  }
`;

const TasksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: ${props => props.theme.colors.textSecondary};
`;

const EmptyIcon = styled.div`
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  color: ${props => props.theme.colors.textSecondary};
`;

const Tasks = () => {
  const [viewMode, setViewMode] = useState('kanban');
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: '完成用户界面设计',
      description: '设计智能客服系统的用户界面，包括聊天界面和设置页面',
      project: '智能客服系统',
      assignee: '李四',
      dueDate: '2024-01-25',
      priority: 'high',
      status: 'todo',
      tags: ['UI/UX', '设计']
    },
    {
      id: '2',
      title: '数据库架构设计',
      description: '设计数据分析平台的数据存储结构和关系模型',
      project: '数据分析平台',
      assignee: '王五',
      dueDate: '2024-01-28',
      priority: 'medium',
      status: 'in-progress',
      tags: ['数据库', '架构']
    },
    {
      id: '3',
      title: 'API接口开发',
      description: '开发移动端应用的后端API接口',
      project: '移动端应用开发',
      assignee: '赵六',
      dueDate: '2024-02-01',
      priority: 'high',
      status: 'in-progress',
      tags: ['API', '后端']
    },
    {
      id: '4',
      title: '用户测试',
      description: '进行用户界面测试和用户体验优化',
      project: '智能客服系统',
      assignee: '张三',
      dueDate: '2024-01-30',
      priority: 'medium',
      status: 'review',
      tags: ['测试', '优化']
    },
    {
      id: '5',
      title: '文档编写',
      description: '编写API文档和用户使用手册',
      project: '数据分析平台',
      assignee: '李四',
      dueDate: '2024-02-05',
      priority: 'low',
      status: 'done',
      tags: ['文档', '维护']
    }
  ]);

  const columns = [
    { id: 'todo', title: '待开始', color: '#a0a0a0' },
    { id: 'in-progress', title: '进行中', color: '#00d4ff' },
    { id: 'review', title: '待审核', color: '#ffd43b' },
    { id: 'done', title: '已完成', color: '#51cf66' }
  ];

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.assignee.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTasksByStatus = (status) => {
    return filteredTasks.filter(task => task.status === status);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;
    
    if (source.droppableId === destination.droppableId) return;

    setTasks(prevTasks => {
      const newTasks = [...prevTasks];
      const task = newTasks.find(t => t.id === draggableId);
      if (task) {
        task.status = destination.droppableId;
      }
      return newTasks;
    });
  };

  const handleTaskCreate = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      status: 'todo'
    };
    setTasks(prev => [...prev, newTask]);
    setShowModal(false);
  };

  return (
    <TasksContainer>
      <PageHeader>
        <PageTitle>任务管理</PageTitle>
        <HeaderActions>
          <SearchContainer>
            <SearchIcon>
              <FiSearch size={20} />
            </SearchIcon>
            <SearchInput
              placeholder="搜索任务..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>
          
          <FilterButton>
            <FiFilter size={16} />
            筛选
          </FilterButton>
          
          <ViewToggle>
            <ViewButton
              active={viewMode === 'kanban'}
              onClick={() => setViewMode('kanban')}
            >
              <FiGrid size={16} />
              看板
            </ViewButton>
            <ViewButton
              active={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <FiList size={16} />
              列表
            </ViewButton>
          </ViewToggle>
          
          <CreateButton onClick={() => setShowModal(true)}>
            <FiPlus size={16} />
            创建任务
          </CreateButton>
        </HeaderActions>
      </PageHeader>

      {filteredTasks.length === 0 ? (
        <EmptyState>
          <EmptyIcon>
            <FiPlus size={32} />
          </EmptyIcon>
          <h3>暂无任务</h3>
          <p>点击"创建任务"开始您的第一个任务</p>
        </EmptyState>
      ) : viewMode === 'kanban' ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <KanbanBoard>
            {columns.map(column => (
              <KanbanColumn key={column.id}>
                <ColumnHeader>
                  <ColumnTitle style={{ color: column.color }}>
                    {column.title}
                  </ColumnTitle>
                  <TaskCount>{getTasksByStatus(column.id).length}</TaskCount>
                </ColumnHeader>
                
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <TaskList
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      style={{
                        backgroundColor: snapshot.isDraggingOver 
                          ? 'rgba(0, 212, 255, 0.1)' 
                          : 'transparent'
                      }}
                    >
                      {getTasksByStatus(column.id).map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <TaskItem
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                ...provided.draggableProps.style,
                                backgroundColor: snapshot.isDragging 
                                  ? 'rgba(0, 212, 255, 0.2)' 
                                  : 'rgba(255, 255, 255, 0.05)'
                              }}
                            >
                              <TaskCard task={task} />
                            </TaskItem>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </TaskList>
                  )}
                </Droppable>
              </KanbanColumn>
            ))}
          </KanbanBoard>
        </DragDropContext>
      ) : (
        <TasksList>
          {filteredTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <TaskCard task={task} listView />
            </motion.div>
          ))}
        </TasksList>
      )}

      {showModal && (
        <TaskModal
          onClose={() => setShowModal(false)}
          onSubmit={handleTaskCreate}
        />
      )}
    </TasksContainer>
  );
};

export default Tasks;
