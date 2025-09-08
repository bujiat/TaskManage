import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiUser, 
  FiBell, 
  FiShield, 
  FiSliders, 
  FiGlobe,
  FiSave
} from 'react-icons/fi';

const SettingsContainer = styled.div`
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

const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 24px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const SettingsNav = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
  height: fit-content;
`;

const NavItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: ${props => props.active ? 'rgba(0, 212, 255, 0.2)' : 'transparent'};
  border: none;
  border-radius: 8px;
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.text};
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  margin-bottom: 8px;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: ${props => props.theme.colors.text};
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const SettingsContent = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 24px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin: 0 0 24px 0;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.theme.colors.text};
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  color: ${props => props.theme.colors.text};
  font-size: 14px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
`;

const TextArea = styled.textarea`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  color: ${props => props.theme.colors.text};
  font-size: 14px;
  min-height: 100px;
  resize: vertical;
  transition: all 0.2s ease;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
`;

const Select = styled.select`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  color: ${props => props.theme.colors.text};
  font-size: 14px;
  transition: all 0.2s ease;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }

  option {
    background: ${props => props.theme.colors.surface};
    color: ${props => props.theme.colors.text};
  }
`;

const Switch = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
`;

const SwitchInput = styled.input`
  display: none;
`;

const SwitchSlider = styled.div`
  width: 48px;
  height: 24px;
  background: ${props => props.checked ? props.theme.colors.primary : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 12px;
  position: relative;
  transition: all 0.2s ease;

  &::before {
    content: '';
    position: absolute;
    top: 2px;
    left: ${props => props.checked ? '26px' : '2px'};
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    transition: all 0.2s ease;
  }
`;

const SwitchLabel = styled.span`
  font-size: 14px;
  color: ${props => props.theme.colors.text};
`;

const SaveButton = styled.button`
  background: ${props => props.theme.colors.gradient};
  border: none;
  border-radius: 8px;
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

const Settings = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [profile, setProfile] = useState({
    name: '张三',
    email: 'zhangsan@company.com',
    role: '项目经理',
    department: '技术部',
    phone: '138-0000-0000',
    bio: '专注于项目管理和团队协作，拥有5年以上的管理经验。'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    taskReminders: true,
    projectUpdates: true,
    weeklyReports: false
  });

  const [preferences, setPreferences] = useState({
    theme: 'dark',
    language: 'zh-CN',
    timezone: 'Asia/Shanghai',
    dateFormat: 'YYYY-MM-DD',
    autoSave: true
  });

  const navItems = [
    { id: 'profile', label: '个人资料', icon: FiUser },
    { id: 'notifications', label: '通知设置', icon: FiBell },
    { id: 'security', label: '安全设置', icon: FiShield },
    { id: 'appearance', label: '外观设置', icon: FiSliders },
    { id: 'general', label: '常规设置', icon: FiGlobe }
  ];

  const handleProfileChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field, value) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const renderProfileSettings = () => (
    <>
      <SectionTitle>个人资料</SectionTitle>
      <FormRow>
        <FormGroup>
          <Label>姓名</Label>
          <Input
            value={profile.name}
            onChange={(e) => handleProfileChange('name', e.target.value)}
          />
        </FormGroup>
        <FormGroup>
          <Label>邮箱</Label>
          <Input
            type="email"
            value={profile.email}
            onChange={(e) => handleProfileChange('email', e.target.value)}
          />
        </FormGroup>
      </FormRow>
      
      <FormRow>
        <FormGroup>
          <Label>职位</Label>
          <Input
            value={profile.role}
            onChange={(e) => handleProfileChange('role', e.target.value)}
          />
        </FormGroup>
        <FormGroup>
          <Label>部门</Label>
          <Select
            value={profile.department}
            onChange={(e) => handleProfileChange('department', e.target.value)}
          >
            <option value="技术部">技术部</option>
            <option value="产品部">产品部</option>
            <option value="市场部">市场部</option>
            <option value="运营部">运营部</option>
          </Select>
        </FormGroup>
      </FormRow>
      
      <FormGroup>
        <Label>电话</Label>
        <Input
          value={profile.phone}
          onChange={(e) => handleProfileChange('phone', e.target.value)}
        />
      </FormGroup>
      
      <FormGroup>
        <Label>个人简介</Label>
        <TextArea
          value={profile.bio}
          onChange={(e) => handleProfileChange('bio', e.target.value)}
          placeholder="介绍一下自己..."
        />
      </FormGroup>
    </>
  );

  const renderNotificationSettings = () => (
    <>
      <SectionTitle>通知设置</SectionTitle>
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={notifications.emailNotifications}
            onChange={(e) => handleNotificationChange('emailNotifications', e.target.checked)}
          />
          <SwitchSlider checked={notifications.emailNotifications} />
          <SwitchLabel>邮件通知</SwitchLabel>
        </Switch>
      </FormGroup>
      
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={notifications.pushNotifications}
            onChange={(e) => handleNotificationChange('pushNotifications', e.target.checked)}
          />
          <SwitchSlider checked={notifications.pushNotifications} />
          <SwitchLabel>推送通知</SwitchLabel>
        </Switch>
      </FormGroup>
      
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={notifications.taskReminders}
            onChange={(e) => handleNotificationChange('taskReminders', e.target.checked)}
          />
          <SwitchSlider checked={notifications.taskReminders} />
          <SwitchLabel>任务提醒</SwitchLabel>
        </Switch>
      </FormGroup>
      
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={notifications.projectUpdates}
            onChange={(e) => handleNotificationChange('projectUpdates', e.target.checked)}
          />
          <SwitchSlider checked={notifications.projectUpdates} />
          <SwitchLabel>项目更新</SwitchLabel>
        </Switch>
      </FormGroup>
      
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={notifications.weeklyReports}
            onChange={(e) => handleNotificationChange('weeklyReports', e.target.checked)}
          />
          <SwitchSlider checked={notifications.weeklyReports} />
          <SwitchLabel>周报提醒</SwitchLabel>
        </Switch>
      </FormGroup>
    </>
  );

  const renderGeneralSettings = () => (
    <>
      <SectionTitle>常规设置</SectionTitle>
      <FormRow>
        <FormGroup>
          <Label>主题</Label>
          <Select
            value={preferences.theme}
            onChange={(e) => handlePreferenceChange('theme', e.target.value)}
          >
            <option value="dark">深色</option>
            <option value="light">浅色</option>
            <option value="auto">跟随系统</option>
          </Select>
        </FormGroup>
        <FormGroup>
          <Label>语言</Label>
          <Select
            value={preferences.language}
            onChange={(e) => handlePreferenceChange('language', e.target.value)}
          >
            <option value="zh-CN">简体中文</option>
            <option value="en-US">English</option>
          </Select>
        </FormGroup>
      </FormRow>
      
      <FormRow>
        <FormGroup>
          <Label>时区</Label>
          <Select
            value={preferences.timezone}
            onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
          >
            <option value="Asia/Shanghai">北京时间</option>
            <option value="America/New_York">纽约时间</option>
            <option value="Europe/London">伦敦时间</option>
          </Select>
        </FormGroup>
        <FormGroup>
          <Label>日期格式</Label>
          <Select
            value={preferences.dateFormat}
            onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
          >
            <option value="YYYY-MM-DD">2024-01-20</option>
            <option value="MM/DD/YYYY">01/20/2024</option>
            <option value="DD/MM/YYYY">20/01/2024</option>
          </Select>
        </FormGroup>
      </FormRow>
      
      <FormGroup>
        <Switch>
          <SwitchInput
            type="checkbox"
            checked={preferences.autoSave}
            onChange={(e) => handlePreferenceChange('autoSave', e.target.checked)}
          />
          <SwitchSlider checked={preferences.autoSave} />
          <SwitchLabel>自动保存</SwitchLabel>
        </Switch>
      </FormGroup>
    </>
  );

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'general':
        return renderGeneralSettings();
      default:
        return renderProfileSettings();
    }
  };

  return (
    <SettingsContainer>
      <PageHeader>
        <PageTitle>设置</PageTitle>
        <PageSubtitle>管理您的账户设置和偏好</PageSubtitle>
      </PageHeader>

      <SettingsGrid>
        <SettingsNav>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              active={activeSection === item.id}
              onClick={() => setActiveSection(item.id)}
            >
              <item.icon size={20} />
              {item.label}
            </NavItem>
          ))}
        </SettingsNav>

        <SettingsContent>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderSettingsContent()}
            
            <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end' }}>
              <SaveButton>
                <FiSave size={16} />
                保存设置
              </SaveButton>
            </div>
          </motion.div>
        </SettingsContent>
      </SettingsGrid>
    </SettingsContainer>
  );
};

export default Settings;
