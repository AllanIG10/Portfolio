const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
export const ACCENT_THEMES = [
  { id: 'crimson', label: 'Crimson', color: '#e54b4b' },
  { id: 'blue', label: 'Royal Blue', color: '#4169e1' },
  { id: 'green', label: 'Emerald', color: '#66B95C' },
  { id: 'brown', label: 'Amber', color: '#ff9800' },
  { id: 'pink', label: 'Rose', color: '#ff5e94' },
  { id: 'orange', label: 'Sunset', color: '#fa5b0f' },
  { id: 'purple', label: 'Violet', color: '#9200ee' },
  { id: 'sky', label: 'Teal', color: '#00D4BD' },
  { id: 'cadetBlue', label: 'Cadet Blue', color: '#5e9e9f' },
  { id: 'olive', label: 'Olive', color: '#666d41' },
  { id: 'red', label: 'Scarlet', color: '#fe0000' },
  { id: 'slate', label: 'Monochrome', color: '#475569' },
];

export const PROFILE = {
  name: 'Allan Ignatius',
  roles: [
    'Full Stack Developer',
    'DevOps & Cloud Engineer',
    'UI/UX Designer',
    'Public Speaker',
  ],
  tagline: 'Full Stack Developer | DevOps & Cloud',
  heroImage:asset('/img/slider/greg-rakozy-0LU4vO5iFpM-unsplash.jpg'),
  portraitImage: asset('/img/about/IMG_0221.JPG'),
  logoForLightBg: asset('/img/logo/new_logo.png'),
  logoForDarkBg:asset('/img/logo/logo_dark.png'),
  cvUrl: 'https://drive.google.com/file/d/1H_vRVxIhh4_XMgnqnUfGZiYOrfgpFGzY/view?usp=sharing',
  bio: "Hello! I'm Allan Ignatius — a Software Designer, DevOps & Cloud enthusiast, Front-End Developer, and UI/UX Designer with a strong passion for creating intuitive, engaging, and impactful digital experiences. I'm dedicated to combining creativity, design thinking, and technical expertise to transform ideas into meaningful digital solutions. With experience in front-end development, web development, and UI/UX design, I focus on building responsive, user-centered interfaces that are both visually appealing and functional. I genuinely enjoy every stage of the design process—from understanding ideas and collaborating with others to designing thoughtful experiences and bringing them to life through technology.",
  highlights: [
    'UI/UX Designer',
    'Public Speaker',
    'Content Writer',
    'Front-End Developer',
    'DevOps',
    'Cloud',
  ],
  stats: [
    { label: 'Certificates Earned', value: 8, suffix: '+' },
    { label: 'Leadership Roles', value: 4, suffix: '' },
    { label: 'Core Disciplines', value: 3, suffix: '' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend & UI/UX',
    summary: 'Designing responsive, user-centered interfaces and modern web applications.',
    tools: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive Design', 'Figma / UI Prototyping', 'Accessibility (WCAG)'],
    metrics: [
      { label: 'UI/UX Designing', value: 95 },
      { label: 'Responsive & User-Friendly Interfaces', value: 90 },
      { label: 'Product Marketing & Positioning', value: 80 },
    ],
  },
  {
    id: 'cloud',
    label: 'DevOps & Cloud',
    summary: 'Deploying scalable infrastructure, CI/CD automation, and Oracle Cloud fundamentals.',
    tools: ['Oracle Cloud (OCI)', 'Docker & Containers', 'Git & GitHub Actions', 'Linux Administration', 'Cloud Security Basics', 'AI Foundations'],
    metrics: [
      { label: 'Cloud Infrastructure Foundations', value: 85 },
      { label: 'CI/CD & Developer Workflows', value: 82 },
      { label: 'Cyber Security Awareness', value: 80 },
    ],
  },
  {
    id: 'leadership',
    label: 'Leadership & Content',
    summary: 'Leading technical communities, editorial teams, and student empowerment programs.',
    tools: ['Public Speaking', 'Technical Writing', 'Event Organization', 'Team Coordination', 'Editorial Direction', 'Community Outreach'],
    metrics: [
      { label: 'Public Speaking & Facilitation', value: 92 },
      { label: 'Editorial & Content Creation', value: 88 },
      { label: 'Team & Community Leadership', value: 94 },
    ],
  },
];

export const CERTIFICATES = [
  {
    id: 'dreams-intern',
    title: 'FrontEnd Development (Internship)',
    issuer: 'Dreams Technologies, UK and India',
    category: 'Internships',
    thumbnail: asset('/img/covers/frontend-cover.jpg'),
    description: 'Completed a hands-on Front-End Development internship building responsive user interfaces and collaborating across international engineering workflows.',
    certificates: [
      {
        label: 'Internship Certificate',
        image:  asset('/img/placeholders/certifi/Dreams Technologies Hub intern Certificate_page-0001.jpg'),
      },
    ],
  },
  {
    id: 'ruddo-intern',
    title: 'Full-Stack Development (Internship)',
    issuer: 'Ruddo Education Solutions',
    category: 'Internships',
    thumbnail:  asset('/img/covers/fullstack-cover.jpg'),
    description: 'Successfully completed intensive full-stack training, live project implementation, and internship deliverables covering frontend and backend workflows.',
    certificates: [
      {
        label: 'Course Completion Certificate',
        image:  asset('/img/placeholders/certifi/Course Completion Certificate (1).jpg'),
      },
      {
        label: 'Internship Completion Certificate',
        image:  asset('/img/placeholders/certifi/Internship Completion Certificate.jpg'),
      },
      {
        label: 'Project Completion Certificate',
        image:  asset('/img/placeholders/certifi/Project Completion Certificate.jpg'),
      },
    ],
  },
  {
    id: 'nit-cyber',
    title: 'Cyber Security (Workshop)',
    issuer: 'NIT Trichy',
    category: 'Workshops',
    thumbnail:  asset('/img/covers/cybersecurity-cover.jpg'),
    description: 'Specialized technical workshop at National Institute of Technology, Tiruchirappalli covering network security, cryptography, and ethical hacking.',
    certificates: [
      {
        label: 'Workshop Certificate',
        image:  asset('/img/placeholders/certifi/cyber_sec.jpg'),
      },
    ],
  },
  {
    id: 'nit-datascience',
    title: 'Data Science (Workshop)',
    issuer: 'NIT Trichy',
    category: 'Workshops',
    thumbnail:  asset('/img/covers/datascience-cover.jpg'),
    description: 'Hands-on workshop at National Institute of Technology, Tiruchirappalli exploring data analysis pipelines and machine learning fundamentals.',
    certificates: [
      {
        label: 'Workshop Certificate',
        image:  asset('/img/placeholders/certifi/Data_sci.jpg'),
      },
    ],
  },
  {
    id: 'oracle-foundations',
    title: 'Oracle Certified Foundations Associate',
    issuer: 'ORACLE University',
    category: 'Cloud & AI',
    thumbnail:  asset('/img/covers/oracle-cloud-cover.jpg'),
    description: 'Validated foundational expertise in Oracle Cloud Infrastructure core services, identity management, networking, and cloud architecture.',
    certificates: [
      {
        label: 'Oracle Foundations Associate',
        image:  asset('/img/placeholders/certifi/Oracle Cloud_page-0001.jpg'),
      },
    ],
  },
  {
    id: 'oracle-ai',
    title: 'Oracle Cloud Infrastructure AI Foundations',
    issuer: 'ORACLE University',
    category: 'Cloud & AI',
    thumbnail:  asset('/img/covers/ai-foundations-cover.jpg'),
    description: 'Certified in Oracle Cloud Infrastructure AI Foundations, covering machine learning, deep learning, and generative AI services on OCI.',
    certificates: [
      {
        label: 'OCI AI Foundations',
        image:  asset('/img/placeholders/certifi/Oracle Cloud_2.jpg'),
      },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    title: 'Bachelor of Computer Science and Engineering',
    duration: '2022 - 2026',
    institution: 'Adithya Institute Of Technology',
    summary:
      'Building a strong foundation in software development, algorithms, data structures, and emerging technologies through coursework, projects, and hands-on experience.',
    details:
      'I am currently pursuing a Bachelor of Computer Science and Engineering at Adithya Institute of Technology (2022 - 2026), where I am building a strong foundation in software development, algorithms, data structures, and emerging technologies. Through coursework, projects, and hands-on experience, I am developing problem-solving skills and practical knowledge in areas such as web development, programming, and database management. I am passionate about leveraging these skills to create innovative solutions and contribute meaningfully to the tech industry.',
    tags: ['Software Engineering', 'Algorithms & Data Structures', 'Web Development', 'Database Management'],
  },
  {
    id: 'hsc',
    title: 'Higher Secondary Certificate (HSC)',
    duration: '2020 - 2022',
    institution: 'Brindisi Matriculation Higher Secondary School',
    summary:
      'Developed critical thinking, analytical skills, and academic discipline across core higher secondary sciences and mathematics.',
    details:
      'I completed my Higher Secondary Certificate (HSC) from Brindisi Matriculation Higher Secondary School during the years 2020–2022. This phase of education provided me with a strong academic foundation and helped me develop critical thinking, time management, and analytical skills that continue to support my personal and professional growth. The rigorous curriculum and diverse subject choices enabled me to specialize according to my interests while preparing for advanced studies and career opportunities.',
    tags: ['Analytical Thinking', 'Time Management', 'Mathematics & Science'],
  },
  {
    id: 'sslc',
    title: 'Secondary School Leaving Certificate (SSLC)',
    duration: '2019 - 2020',
    institution: 'Brindisi Matriculation Higher Secondary School',
    summary:
      'Established foundational proficiency across core subjects alongside discipline, perseverance, and adaptability.',
    details:
      'Successfully completed the Secondary School Leaving Certificate (SSLC) from Brindisi Matriculation Higher Secondary School during the academic year 2019-2020. This foundational certification reflects a strong commitment to academic excellence and personal growth, providing a robust platform for future educational and career pursuits.',
    tags: ['Core Academics', 'Discipline', 'Foundation'],
  },
];

export const LEADERSHIP_EXPERIENCE = [
  {
    id: 'cse-president',
    title: 'President — CSE Association',
    duration: '2025 - 2026',
    institution: 'Adithya Institute of Technology',
    summary:
      'Leading departmental technical events, workshops, and seminars while bridging communication between students and faculty.',
    details:
      'Elevated as President of the Computer Science and Engineering Association for the 2025–2026 academic year, spearheading student-led technical communities, hackathons, and continuous learning initiatives.',
    tags: ['Department Leadership', 'Technical Events', 'Student Mentorship'],
  },
  {
    id: 'rotaract-vp',
    title: 'Vice-President',
    duration: '2025 - 2026',
    institution: 'Rotaract Club of Coimbatore Sparks',
    summary:
      'Coordinating community service programs, sponsor outreach, and youth leadership initiatives.',
    details:
      'Supervising club operations, organizing outreach events, and collaborating with external partners to deliver high-impact community service initiatives.',
    tags: ['Community Service', 'Operations', 'Public Speaking'],
  },
  {
    id: 'joint-editor',
    title: 'Joint Editor — CSE Association',
    duration: '2024 - 2025',
    institution: 'Adithya Institute of Technology',
    summary:
      'Directed editorial workflows, technical newsletters, and departmental publications.',
    details:
      'Collaborated with faculty advisors and student contributors to plan, review, and publish technical articles and event updates.',
    tags: ['Editorial Strategy', 'Content Writing', 'Publications'],
  },
  {
    id: 'public-image',
    title: 'Public Image Director',
    duration: '2023 - 2024',
    institution: 'Rotaract Club of Adithya',
    summary:
      'Managed brand identity, digital media campaigns, and event documentation across platforms.',
    details:
      'Led photography, videography, and social communication strategies to amplify student participation and community awareness.',
    tags: ['Digital Media', 'Brand Presence', 'Outreach'],
  },
];

export const NEWS_ITEMS = [
  {
    id: 'cse-association-president',
    title: 'Elevated as CSE Association President',
    category: 'Leadership',
    organization: 'Adithya Institute of Technology – Department of CSE',
    date: '26th September 2025',
    image:  asset('/img/placeholders/president.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'It is a moment of great honor and pride as Allan Ignatius A has been elevated as the President of the Computer Science and Engineering Association for the academic year 2025–2026 at Adithya Institute of Technology. This achievement stands as a testament to his dedication, leadership qualities, and consistent involvement in academic and departmental activities.',
    ],
    blockquote:
      'As President, Allan will be leading the association in organizing a wide range of technical events, workshops, and seminars aimed at fostering innovation, collaboration, and professional development among students. His role will be pivotal in bridging the gap between students and faculty, encouraging active participation, and nurturing a culture of continuous learning within the department.',
    closing:
      "This milestone not only highlights Allan’s commitment to excellence but also inspires his peers to take initiative and contribute towards the collective growth of the Computer Science and Engineering community. The department extends its heartfelt congratulations and best wishes for a successful and impactful tenure ahead.",
  },
  {
    id: 'rotaract-vice-president',
    title: 'Vice President — Rotaract Club of Coimbatore Sparks',
    category: 'Leadership',
    organization: 'Rotaract Club of Coimbatore Sparks',
    date: '27th July 2025',
    image:  asset('/img/placeholders/vice-president.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'Being elevated as the Vice-President of the Rotaract Club of Coimbatore Sparks for the year 2025–2026 marks a significant milestone in my personal and professional journey. This position reflects the trust and recognition I have earned through active involvement, teamwork, and consistent contributions to the club’s initiatives. It provides me with an opportunity to take on greater responsibilities, lead with integrity, and drive projects that align with the Rotaract mission of creating meaningful social impact and empowering youth.',
    ],
    blockquote:
      'As Vice-President, I play a key role in planning, organizing, and supervising community service programs, leadership events, and outreach activities. My focus is on fostering collaboration within the team, ensuring effective communication, and maintaining harmony among members to achieve collective goals. This role also allows me to coordinate with external partners and sponsors, manage event logistics, and oversee the smooth execution of club operations that benefit both the members and the community.',
    closing:
      'Beyond administrative and leadership duties, this position has significantly enhanced my organizational, interpersonal, and decision-making skills. It has given me valuable exposure to teamwork, public speaking, and project management under real-world conditions. Through Rotaract, I continue to grow as a responsible leader who values service above self — striving to inspire others, promote volunteerism, and contribute positively to the society around me.',
  },
  {
    id: 'as-i-evolve-leadership',
    title: '“As I Evolve” Leadership Graduation',
    category: 'Leadership',
    organization: 'The Rotary Club of Coimbatore',
    date: '1st May 2025',
    image:  asset('/img/placeholders/leadership.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'I am honored to have graduated from the “As I Evolve” leadership development program, an initiative organized by the Rotary Club of Coimbatore. This prestigious program was designed to nurture young professionals and student leaders through a series of interactive sessions focused on self-discovery, leadership enhancement, and community service. Graduating from this program signifies the successful completion of a journey that encouraged personal transformation and professional growth under the mentorship of distinguished Rotarians and industry experts.',
    ],
    blockquote:
      'Throughout the program, I had the opportunity to engage in thought-provoking discussions, workshops, and real-life case studies that emphasized the importance of communication, ethics, teamwork, and social responsibility. Each session contributed to strengthening my leadership outlook and personal discipline while inspiring me to think more strategically about solving community challenges. The holistic nature of the program helped me evolve as a confident and compassionate leader who values collaboration and empathy.',
    closing:
      'Graduating from the “As I Evolve” sessions stands as a proud milestone in my professional development journey. It not only deepened my understanding of leadership but also reaffirmed my commitment to lifelong learning and social contribution. This achievement continues to motivate me to apply the principles I learned — to lead with purpose, influence positively, and contribute meaningfully to both my organization and society.',
  },
  {
    id: 'nit-trichy-workshop',
    title: 'NIT Trichy — Cyber Security & Data Science Workshop',
    category: 'Workshops',
    organization: 'National Institute of Technology (NIT), Trichy',
    date: '8th March 2025',
    image:  asset('/img/placeholders/nit-workshop.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'I had the privilege of completing a specialized workshop on Cyber Security and Data Science conducted at the National Institute of Technology (NIT), Tiruchirappalli. This workshop provided an in-depth understanding of the modern challenges and advancements in the fields of data protection, ethical hacking, and data-driven technologies. Attending this program at one of India’s premier technical institutions offered me an enriching academic and practical learning experience guided by expert faculty and industry professionals.',
    ],
    blockquote:
      'Throughout the sessions, I gained valuable insights into key concepts such as network security, cryptography, data analysis, and machine learning applications in cyber defense. The workshop also included live demonstrations, hands-on lab exercises, and collaborative discussions that enhanced my ability to approach real-world problems with analytical and critical thinking skills. This exposure allowed me to strengthen both my technical knowledge and problem-solving capabilities in emerging digital domains.',
    closing:
      'Successfully completing the workshop not only broadened my understanding of cybersecurity and data science but also reinforced my passion for exploring interdisciplinary technologies. It served as a platform to enhance my technical proficiency, teamwork, and research-oriented mindset. This achievement stands as a testament to my continuous effort toward upskilling and staying ahead in the rapidly evolving world of technology and innovation.',
  },
  {
    id: 'joint-editor-cse',
    title: 'Joint-Editor — CSE Association',
    category: 'Editorial',
    organization: 'Adithya Institute of Technology – Department of CSE',
    date: '15th October 2024',
    image:  asset('/img/placeholders/joint-editor.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'In 2024, I was honored to be appointed as Joint Editor for the Computer Science and Engineering Association at Adithya Institute of Technology. In this prestigious role, I was entrusted with overseeing the association’s editorial content, maintaining the accuracy and quality of technical publications, and ensuring that all communications reflected professionalism and clarity. This position allowed me to work closely with faculty advisors and student members, fostering a culture of excellence in content creation and knowledge dissemination across the department.',
    ],
    blockquote:
      'Throughout my tenure, I collaborated extensively with team members to plan, design, and publish newsletters, technical articles, and event updates. I played a key role in coordinating editorial schedules, reviewing submissions for quality and relevance, and implementing improvements to enhance the readability and impact of our publications. This experience strengthened my skills in content management, strategic planning, leadership, and professional communication, while emphasizing the importance of teamwork, accountability, and attention to detail.',
    closing:
      'Being part of the CSE Association provided me with a unique platform to actively engage with the student community, organize initiatives that promoted technical learning, and contribute to knowledge-sharing across various projects and events. I gained valuable experience in managing editorial workflows, mentoring junior members, and fostering collaboration among peers.',
  },
  {
    id: 'public-image-rotaract',
    title: 'Public-Image — Rotaract Club of Adithya',
    category: 'Editorial',
    organization: 'Rotaract Club of Adithya',
    date: '23rd September 2023',
    image:  asset('/img/placeholders/public-image.jpg'),
    readTime: '2 min read',
    paragraphs: [
      'In 2023–24, I had the honor of being appointed as Public Image for the Rotaract Club of Adithya Institute of Technology. In this role, I was entrusted with managing the club’s public presence, maintaining its reputation, and effectively communicating its vision, values, and initiatives. I represented the club professionally to students, faculty, and external stakeholders, ensuring that every activity reflected the club’s mission of service, leadership, and community engagement.',
    ],
    blockquote:
      'Throughout my tenure, I collaborated closely with team members to design, plan, and execute communication strategies across multiple platforms, including social media, newsletters, and event promotions. I coordinated photography, videography, and written content to document and showcase club events, drives, and community service initiatives. This role enhanced my skills in digital media management, content creation, strategic planning, and public relations, while emphasizing creativity, attention to detail, and effective messaging to a wide audience.',
    closing:
      'Being part of the Rotaract Club as Public Image allowed me to engage meaningfully with the student community, increase participation in social and technical initiatives, and foster connections with various campus and external stakeholders. The experience strengthened my leadership, organizational, and interpersonal skills.',
  },
];

export const CONTACT_INFO = {
  address: 'Coimbatore, Tamil Nadu, INDIA',
  email: 'allanignatius1007@gmail.com',
  phone: '+91 9487222224',
  availability: 'Monday through Friday · 9:00 a.m. – 8:00 p.m. IST',
  socials: [
    {
      name: 'LinkedIn',
      handle: 'Allan Ignatius',
      url: 'https://www.linkedin.com/in/allan-ignatius-47693b29a',
    },
    {
      name: 'Instagram',
      handle: '@_.allan_ignatius._',
      url: 'https://www.instagram.com/_.allan_ignatius._?igsh=MW1ic2loNndueG9vdQ==',
    },
    {
      name: 'Facebook',
      handle: '@_.allan_ignatius._',
      url: 'https://www.facebook.com/profile.php?id=100026571753591&ref=_ig_profile_ac',
    },
    {
      name: 'WhatsApp',
      handle: '+91 94872 22224',
      url: 'https://wa.me/919487222224',
    },
  ],
};
