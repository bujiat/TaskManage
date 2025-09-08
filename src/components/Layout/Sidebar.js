import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { 
  FiHome, 
  FiFolder, 
  FiCheckSquare, 
  FiBarChart2, 
  FiSettings,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';

const SidebarContainer = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: ${props => props.isOpen ? '280px' : '80px'};
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  transition: width 0.3s ease;
  z-index: 1000;
  overflow: hidden;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    transform: translateX(${props => props.mobileOpen ? '0' : '-100%'});
    width: 280px;
    transition: transform 0.3s ease;
  }
`;

const SidebarHeader = styled.div`
  padding: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: 18px;
  white-space: nowrap;
  overflow: hidden;
`;

const LogoIcon = styled.div`
  width: 32px;
  height: 32px;
  background: ${props => props.theme.colors.gradient};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.primary};
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Navigation = styled.nav`
  padding: 24px 0;
  flex: 1;
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  color: ${props => props.theme.colors.textSecondary};
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
  white-space: nowrap;
  overflow: hidden;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: ${props => props.theme.colors.primary};
  }

  &.active {
    background: rgba(0, 212, 255, 0.1);
    color: ${props => props.theme.colors.primary};
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: ${props => props.theme.colors.gradient};
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 20px 24px;
  }
`;

const NavIcon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const NavText = styled.span`
  font-weight: 500;
  transition: opacity 0.3s ease;
  opacity: ${props => props.isOpen ? '1' : '0'};
  transform: translateX(${props => props.isOpen ? '0' : '-20px'});
`;

const MobileOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: ${props => props.visible ? 'block' : 'none'};

  @media (min-width: ${props => props.theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Sidebar = ({ isOpen, onToggle, mobileOpen, onMobileToggle }) => {
  const navItems = [
    { path: '/', icon: FiHome, label: '仪表板' },
    { path: '/projects', icon: FiFolder, label: '项目管理' },
    { path: '/tasks', icon: FiCheckSquare, label: '任务管理' },
    { path: '/analytics', icon: FiBarChart2, label: '数据分析' },
    { path: '/settings', icon: FiSettings, label: '设置' },
  ];

  return (
    <>
      <MobileOverlay visible={mobileOpen} onClick={onMobileToggle} />
      <SidebarContainer isOpen={isOpen} mobileOpen={mobileOpen}>
        <SidebarHeader>
          <Logo>
            <LogoIcon>
              <FiFolder size={18} />
            </LogoIcon>
            {isOpen && '智能项目管理'}
          </Logo>
          <ToggleButton onClick={onToggle}>
            {isOpen ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
          </ToggleButton>
        </SidebarHeader>
        
        <Navigation>
          {navItems.map((item) => (
            <NavItem key={item.path} to={item.path}>
              <NavIcon>
                <item.icon size={20} />
              </NavIcon>
              <NavText isOpen={isOpen}>{item.label}</NavText>
            </NavItem>
          ))}
        </Navigation>
      </SidebarContainer>
    </>
  );
};

export default Sidebar;
