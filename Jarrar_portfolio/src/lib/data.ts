import { Github, Code, BrainCircuit, Bot, Database, Server, Palette } from 'lucide-react';

export const skills = [
  { name: 'React', level: 95 },
  { name: 'Next.js', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'Java', level: 85 },
  { name: 'Firebase', level: 80 },
  { name: 'Python', level: 90 },
  { name: 'AI/ML', level: 87 },
  { name: 'JavaScript', level: 95 },
];

export const projects = [
  {
    title: 'Plant Disease Detection',
    category: 'Artificial Intelligence',
    image: '/images/Plant disease Detection.jpg',
    dataAiHint: 'plant biology',
    description: 'Utilized ResNet-50, a powerful deep learning architecture, for high-accuracy image classification of plant diseases. The model is effective at extracting intricate features from high-resolution images of plant leaves, enabling early and reliable detection to improve crop health management.',
    tags: ['AI', 'ResNet-50', 'Computer Vision'],
    link: 'https://github.com/MuhammadJarrarHaider',
  },
  {
    title: 'Malware Detection System',
    category: 'Artificial Intelligence',
    image: '/images/Malware Detection using AI.png',
    dataAiHint: 'cyber security',
    description: 'Developed a malware detection system using a Convolutional Neural Network (CNN). The CNN analyzes binary code and system behavior patterns to identify and classify various types of malware with high precision, enhancing cybersecurity defenses.',
    tags: ['AI', 'CNN', 'Cybersecurity'],
    link: 'https://github.com/MuhammadJarrarHaider',
  },
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    image: '/images/Ecommerce platform.jpg',
    dataAiHint: 'online shopping',
    description: 'A full-stack e-commerce website built with modern web technologies. Features include product catalog, shopping cart, user authentication, and a responsive design for a seamless shopping experience across all devices.',
    tags: ['Web Dev', 'React', 'E-commerce'],
    link: 'https://github.com/MuhammadJarrarHaider',
  },
  {
    title: 'Portfolio Website Template',
    category: 'Web Design',
    image: '/images/portfolio-8.jpg',
    dataAiHint: 'web design',
    description: 'A sleek and modern PSD template for personal portfolios. The design focuses on clean layouts, typography, and a visually appealing presentation to showcase creative work effectively.',
    tags: ['Web Design', 'UI/UX', 'PSD'],
    link: 'https://github.com/MuhammadJarrarHaider',
  },
];

export const services = [
  {
    icon: Code,
    title: 'Front-end Development',
    description: 'Building responsive, interactive, and performant web applications using modern frameworks like React and Next.js.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Model Training',
    description: 'Developing and training custom machine learning and deep learning models for tasks like image classification and NLP.',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    description: 'Integrating AI and machine learning capabilities into new or existing applications to create intelligent solutions.',
  },
  {
    icon: Server,
    title: 'Back-end Development',
    description: 'Crafting robust server-side logic and APIs, with experience in Java and integrating services like Firebase.',
  },
  {
    icon: Database,
    title: 'Data Preprocessing',
    description: 'Cleaning, transforming, and preparing datasets to ensure high-quality inputs for effective model training.',
  },
  {
    icon: Palette,
    title: 'Web Design',
    description: 'Creating visually appealing and user-friendly interfaces that enhance user experience and brand identity.',
  },
];

export const experience = [
  {
    date: '2021 - Present',
    title: 'Bachelor of Science in Computer Science',
    institution: 'Capital University of Science and Technology, Islamabad',
    description: 'Currently in the 8th semester, specializing in Artificial Intelligence and Software Development. Gaining in-depth knowledge of algorithms, data structures, and modern development practices.',
  },
  {
    date: 'Key Skills',
    title: 'Programming & Technologies',
    institution: 'Technical Proficiency',
    description: 'Proficient in Python, Java, JavaScript/TypeScript, HTML/CSS. Experienced with frameworks like React, Next.js, and backend services including Firebase.',
  },
  {
    date: 'Expertise',
    title: 'AI & Data Science',
    institution: 'Specialized Knowledge',
    description: 'Skilled in Model Training, Data Preprocessing, Machine Learning, Deep Learning (CNNs, ResNet), and Natural Language Processing.',
  },
];
