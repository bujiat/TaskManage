import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import ProjectCard from '../components/Projects/ProjectCard';
import ProjectModal from '../components/Projects/ProjectModal';

const ProjectsContainer = styled.div`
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

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ProjectsList = styled.div`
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

const Projects = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const projects = [
    {
      id: 1,
      name: '智能客服系统',
      description: '基于AI的智能客服解决方案，提供24/7客户支持',
      department: '技术部',
      status: '进行中',
      progress: 75,
      priority: 'high',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      manager: '张三',
      members: 8,
      budget: 500000,
      tags: ['AI', '客服', '自动化']
    },
    {
      id: 2,
      name: '移动端应用开发',
      description: '企业级移动应用，支持iOS和Android平台',
      department: '产品部',
      status: '进行中',
      progress: 45,
      priority: 'medium',
      startDate: '2024-01-15',
      endDate: '2024-04-30',
      manager: '李四',
      members: 6,
      budget: 300000,
      tags: ['移动端', 'React Native', '跨平台']
    },
    {
      id: 3,
      name: '数据分析平台',
      description: '企业数据分析和可视化平台，支持实时监控',
      department: '技术部',
      status: '即将完成',
      progress: 90,
      priority: 'high',
      startDate: '2023-11-01',
      endDate: '2024-01-31',
      manager: '王五',
      members: 5,
      budget: 400000,
      tags: ['数据分析', '可视化', '实时监控']
    },
    {
      id: 4,
      name: '用户管理系统',
      description: '统一的用户身份认证和权限管理系统',
      department: '技术部',
      status: '已完成',
      progress: 100,
      priority: 'medium',
      startDate: '2023-09-01',
      endDate: '2023-12-31',
      manager: '赵六',
      members: 4,
      budget: 200000,
      tags: ['用户管理', '认证', '权限']
    }
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProjectsContainer>
      <PageHeader>
        <PageTitle>项目管理</PageTitle>
        <HeaderActions>
          <SearchContainer>
            <SearchIcon>
              <FiSearch size={20} />
            </SearchIcon>
            <SearchInput
              placeholder="搜索项目..."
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
              active={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid size={16} />
            </ViewButton>
            <ViewButton
              active={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <FiList size={16} />
            </ViewButton>
          </ViewToggle>
          
          <CreateButton onClick={() => setShowModal(true)}>
            <FiPlus size={16} />
            创建项目
          </CreateButton>
        </HeaderActions>
      </PageHeader>

      {filteredProjects.length === 0 ? (
        <EmptyState>
          <EmptyIcon>
            <FiPlus size={32} />
          </EmptyIcon>
          <h3>暂无项目</h3>
          <p>点击"创建项目"开始您的第一个项目</p>
        </EmptyState>
      ) : (
        viewMode === 'grid' ? (
          <ProjectsGrid>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </ProjectsGrid>
        ) : (
          <ProjectsList>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ProjectCard project={project} listView />
              </motion.div>
            ))}
          </ProjectsList>
        )
      )}

      {showModal && (
        <ProjectModal
          onClose={() => setShowModal(false)}
          onSubmit={(projectData) => {
            console.log('创建项目:', projectData);
            setShowModal(false);
          }}
        />
      )}
    </ProjectsContainer>
  );
};

export default Projects;
