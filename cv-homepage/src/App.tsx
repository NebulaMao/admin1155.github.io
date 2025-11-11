import React, { useState } from 'react';
import {
  Layout,
  Menu,
  Avatar,
  Button,
  Card,
  Progress,
  Timeline,
  Tag,
  Row,
  Col,
  Form,
  Input,
  Typography,
  Divider,
  Space,
} from 'antd';
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  CodeOutlined,
  RocketOutlined,
  TrophyOutlined,
  BookOutlined,
  UserOutlined,
  HomeOutlined,
  ProjectOutlined,
  ContactsOutlined,
} from '@ant-design/icons';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const skills = [
    { name: 'React / TypeScript', level: 95, color: '#1890ff' },
    { name: 'Node.js / Express', level: 90, color: '#52c41a' },
    { name: 'Python / Django', level: 85, color: '#faad14' },
    { name: 'UI/UX Design', level: 80, color: '#eb2f96' },
    { name: 'Cloud Services (AWS/Azure)', level: 75, color: '#722ed1' },
    { name: 'Database (SQL/NoSQL)', level: 88, color: '#13c2c2' },
  ];

  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovation Inc.',
      period: '2022 - Present',
      description: 'Leading development of enterprise-level web applications using React, Node.js, and cloud technologies.',
      color: '#1890ff',
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client projects, focusing on responsive design and performance optimization.',
      color: '#52c41a',
    },
    {
      title: 'Frontend Developer',
      company: 'Creative Web Studio',
      period: '2018 - 2020',
      description: 'Built interactive user interfaces and collaborated with design teams to create engaging web experiences.',
      color: '#faad14',
    },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration, inventory management, and analytics dashboard.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      icon: <RocketOutlined />,
    },
    {
      title: 'Task Management System',
      description: 'Collaborative project management tool with real-time updates, team chat, and progress tracking.',
      tags: ['TypeScript', 'WebSocket', 'PostgreSQL', 'Redis'],
      icon: <ProjectOutlined />,
    },
    {
      title: 'AI Content Generator',
      description: 'Machine learning powered content creation tool with natural language processing capabilities.',
      tags: ['Python', 'TensorFlow', 'FastAPI', 'React'],
      icon: <CodeOutlined />,
    },
    {
      title: 'Mobile Fitness App',
      description: 'Cross-platform fitness tracking application with workout plans, nutrition tracking, and social features.',
      tags: ['React Native', 'Firebase', 'Redux', 'GraphQL'],
      icon: <TrophyOutlined />,
    },
  ];

  const education = [
    {
      degree: 'Master of Computer Science',
      school: 'Stanford University',
      period: '2016 - 2018',
      description: 'Specialized in Artificial Intelligence and Machine Learning',
    },
    {
      degree: 'Bachelor of Software Engineering',
      school: 'MIT',
      period: '2012 - 2016',
      description: 'Focus on Web Technologies and Distributed Systems',
    },
  ];

  return (
    <Layout className="layout">
      <Header className="header">
        <div className="logo">
          <CodeOutlined style={{ fontSize: '24px', marginRight: '8px' }} />
          <span>Portfolio</span>
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[activeSection]}
          items={[
            { key: 'home', icon: <HomeOutlined />, label: 'Home', onClick: () => scrollToSection('home') },
            { key: 'about', icon: <UserOutlined />, label: 'About', onClick: () => scrollToSection('about') },
            { key: 'skills', icon: <CodeOutlined />, label: 'Skills', onClick: () => scrollToSection('skills') },
            { key: 'experience', icon: <RocketOutlined />, label: 'Experience', onClick: () => scrollToSection('experience') },
            { key: 'projects', icon: <ProjectOutlined />, label: 'Projects', onClick: () => scrollToSection('projects') },
            { key: 'contact', icon: <ContactsOutlined />, label: 'Contact', onClick: () => scrollToSection('contact') },
          ]}
        />
      </Header>

      <Content>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <Avatar
              size={180}
              icon={<UserOutlined />}
              className="hero-avatar"
              style={{ backgroundColor: '#1890ff' }}
            />
            <Title level={1} className="hero-title">
              Hello, I'm <span className="gradient-text">Alex Johnson</span>
            </Title>
            <Title level={3} className="hero-subtitle">
              Full Stack Developer & UI/UX Enthusiast
            </Title>
            <Paragraph className="hero-description">
              Passionate about creating beautiful, functional, and user-friendly applications
              that make a difference in people's lives.
            </Paragraph>
            <Space size="large" className="hero-buttons">
              <Button type="primary" size="large" icon={<MailOutlined />} onClick={() => scrollToSection('contact')}>
                Get In Touch
              </Button>
              <Button size="large" icon={<ProjectOutlined />} onClick={() => scrollToSection('projects')}>
                View Projects
              </Button>
            </Space>
            <Space size="large" className="hero-social">
              <Button type="text" size="large" icon={<GithubOutlined />} href="https://github.com" target="_blank" />
              <Button type="text" size="large" icon={<LinkedinOutlined />} href="https://linkedin.com" target="_blank" />
              <Button type="text" size="large" icon={<MailOutlined />} href="mailto:alex@example.com" />
            </Space>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section about-section">
          <div className="container">
            <Title level={2} className="section-title">
              About Me
            </Title>
            <Row gutter={[32, 32]} align="middle">
              <Col xs={24} md={12}>
                <Card className="about-card" bordered={false}>
                  <Paragraph className="about-text">
                    I'm a passionate Full Stack Developer with over 7 years of experience in building
                    web applications. I specialize in React, Node.js, and modern web technologies.
                  </Paragraph>
                  <Paragraph className="about-text">
                    My journey in software development started with a curiosity about how things work
                    on the internet. Today, I've had the privilege of working with startups, agencies,
                    and large corporations to bring their digital visions to life.
                  </Paragraph>
                  <Paragraph className="about-text">
                    When I'm not coding, you can find me contributing to open-source projects,
                    writing technical blogs, or exploring new technologies and frameworks.
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} md={12}>
                <Card className="info-card" bordered={false}>
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <div className="info-item">
                      <EnvironmentOutlined className="info-icon" />
                      <Text strong>Location:</Text>
                      <Text> San Francisco, CA</Text>
                    </div>
                    <div className="info-item">
                      <MailOutlined className="info-icon" />
                      <Text strong>Email:</Text>
                      <Text> alex.johnson@example.com</Text>
                    </div>
                    <div className="info-item">
                      <PhoneOutlined className="info-icon" />
                      <Text strong>Phone:</Text>
                      <Text> +1 (555) 123-4567</Text>
                    </div>
                    <div className="info-item">
                      <BookOutlined className="info-icon" />
                      <Text strong>Education:</Text>
                      <Text> Master's in Computer Science</Text>
                    </div>
                  </Space>
                </Card>
              </Col>
            </Row>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section skills-section">
          <div className="container">
            <Title level={2} className="section-title">
              Skills & Expertise
            </Title>
            <Row gutter={[32, 32]}>
              {skills.map((skill, index) => (
                <Col xs={24} md={12} key={index}>
                  <Card className="skill-card" bordered={false}>
                    <div className="skill-header">
                      <Text strong className="skill-name">{skill.name}</Text>
                      <Text className="skill-percent">{skill.level}%</Text>
                    </div>
                    <Progress
                      percent={skill.level}
                      strokeColor={skill.color}
                      showInfo={false}
                      strokeWidth={12}
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section experience-section">
          <div className="container">
            <Title level={2} className="section-title">
              Work Experience
            </Title>
            <Timeline
              mode="alternate"
              items={experiences.map((exp, index) => ({
                color: exp.color,
                children: (
                  <Card className="experience-card" bordered={false}>
                    <Title level={4}>{exp.title}</Title>
                    <Text strong style={{ color: exp.color }}>{exp.company}</Text>
                    <br />
                    <Text type="secondary">{exp.period}</Text>
                    <Paragraph style={{ marginTop: '12px' }}>{exp.description}</Paragraph>
                  </Card>
                ),
              }))}
            />
            <Divider />
            <Title level={3} style={{ textAlign: 'center', marginTop: '48px' }}>
              Education
            </Title>
            <Row gutter={[32, 32]} style={{ marginTop: '32px' }}>
              {education.map((edu, index) => (
                <Col xs={24} md={12} key={index}>
                  <Card className="education-card" bordered={false}>
                    <BookOutlined className="education-icon" />
                    <Title level={4}>{edu.degree}</Title>
                    <Text strong>{edu.school}</Text>
                    <br />
                    <Text type="secondary">{edu.period}</Text>
                    <Paragraph style={{ marginTop: '12px' }}>{edu.description}</Paragraph>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section projects-section">
          <div className="container">
            <Title level={2} className="section-title">
              Featured Projects
            </Title>
            <Row gutter={[32, 32]}>
              {projects.map((project, index) => (
                <Col xs={24} md={12} lg={12} key={index}>
                  <Card
                    className="project-card"
                    bordered={false}
                    hoverable
                  >
                    <div className="project-icon">{project.icon}</div>
                    <Title level={4}>{project.title}</Title>
                    <Paragraph>{project.description}</Paragraph>
                    <div className="project-tags">
                      {project.tags.map((tag, idx) => (
                        <Tag key={idx} color="blue">{tag}</Tag>
                      ))}
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <Title level={2} className="section-title">
              Get In Touch
            </Title>
            <Row gutter={[32, 32]} justify="center">
              <Col xs={24} md={16} lg={12}>
                <Card className="contact-card" bordered={false}>
                  <Paragraph style={{ textAlign: 'center', marginBottom: '32px' }}>
                    Have a project in mind or just want to say hi? Feel free to reach out!
                  </Paragraph>
                  <Form layout="vertical">
                    <Form.Item label="Name" name="name" rules={[{ required: true }]}>
                      <Input size="large" placeholder="Your Name" />
                    </Form.Item>
                    <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
                      <Input size="large" placeholder="your.email@example.com" />
                    </Form.Item>
                    <Form.Item label="Message" name="message" rules={[{ required: true }]}>
                      <TextArea rows={4} placeholder="Your message..." />
                    </Form.Item>
                    <Form.Item>
                      <Button type="primary" size="large" block icon={<MailOutlined />}>
                        Send Message
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </Col>
            </Row>
          </div>
        </section>
      </Content>

      <Footer className="footer">
        <Text>© 2025 Alex Johnson. Built with React & Ant Design</Text>
        <Space>
          <Button type="link" icon={<GithubOutlined />} href="https://github.com" target="_blank" />
          <Button type="link" icon={<LinkedinOutlined />} href="https://linkedin.com" target="_blank" />
          <Button type="link" icon={<MailOutlined />} href="mailto:alex@example.com" />
        </Space>
      </Footer>
    </Layout>
  );
};

export default App;
