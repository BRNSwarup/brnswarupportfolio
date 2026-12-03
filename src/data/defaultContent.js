import { supabase } from '../lib/supabase';

export const STORAGE_KEY = 'portfolio_admin_content_v1';
const SUPABASE_TABLE = 'portfolio_content';
const SUPABASE_ROW_ID = 'main';

export const defaultContent = {
  hero: {
    brand: 'BRNSWARUP',
    title: 'B.R.N.SWARUP',
    watermark: 'BRNSWARUP',
    roles: ['MERN Full Stack Developer', 'Frontend Developer', 'Web Developer'],
    resumeText: 'Get Resume ↗',
    resumeHref: 'https://drive.google.com/file/d/1VRIY_BCRR1ch06VqbzEoFDbFRwu7IUjD/view?usp=drivesdk',
    splineScene: 'https://prod.spline.design/pjyBt0h14XWo5KJB/scene.splinecode',
  },
  about: {
    heading: 'About Me',
    bio: 'Motivated MERN Stack Developer with experience in building responsive, scalable, and user-friendly web applications using HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, and MySQL. Skilled in developing reusable UI components, building RESTful APIs, integrating frontend and backend services, and implementing authentication systems. Strong understanding of modern web development practices, clean code principles, debugging, and performance optimization. Passionate about learning new technologies and creating efficient, user-focused digital solutions.',
    ctaText: 'see my projects ↗',
    ctaHref: '#projects',
  },
  skills: {
    heading: 'Skills',
    categories: [
      {
        title: 'Proficient',
        items: ['HTML', 'CSS', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js'],
      },
      {
        title: 'Familiar',
        items: ['MongoDB', 'TypeScript', 'Git & GitHub', 'Figma', 'Postman', 'AI Tools (ChatGPT GitHub Copilot Claude)'],
      },
      {
        title: 'Tools & Platforms',
        items: ['Git', 'GitHub', 'Netlify', 'Vercel', 'VS Code'],
      },
    ],
    technologies: [
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
    ],
  },
  projects: {
    heading: 'Projects',
    items: [
      {
        id: 1,
        title: 'Image Search Website',
        category: 'Frontend Development',
        description:
          'Responsive image search application that fetches and displays high-quality images in real time using the Unsplash API with dynamic search functionality.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Unsplash API'],
        accent: '#dbeafe',
        image: '',
        live: 'https://poetic-biscotti-4f590c.netlify.app/',
        code: 'https://github.com/BRNSwarup'
      },
      {
        id: 2,
        title: 'Full Stack Grocery Delivery E-Commerce',
        category: 'MERN Stack',
        description:
          'Full-stack grocery delivery platform featuring product browsing, shopping cart, user authentication, order management, secure online payments, and an admin dashboard.',
        tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
        accent: '#dcfce7',
        image: '',
        live: 'https://e-commerce-reactjs-murex.vercel.app/',
        code: 'https://github.com/BRNSwarup'
      },
      {
        id: 3,
        title: 'SSD Creative Studio',
        category: 'Business Portfolio',
        description:
          'Modern creative photography business portfolio website showcasing studio services, photography collections, creative work, and brand identity with responsive layouts, smooth animations, and interactive UI elements.',
        tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vite'],
        accent: '#f3e8ff',
        image: '',
        live: 'https://ssdcreativestudio.vercel.app/',
        code: 'https://github.com/BRNSwarup'
      }
    ],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        role: 'MERN Stack Development Intern',
        company: 'Intrasphere Labs',
        period: 'Dec 2025 – May 2026',
        summary: 'Developed a web application that helps photographers securely manage and store client data, in platform.',
        bullets: [
          'Contributed to the frontend development using React.js by developing and customizing responsive UI components with prebuilt UI libraries to implement features and enhance user experience.',
        ],
      },
    ],
  },
  contact: {
    heading: 'Get in Touch',
    subtitle: "I'm currently available for freelance work and full-time opportunities. Let's build something great together.",
    email: 'bswarup2222@gmail.com',
    github: 'https://github.com/BRNSwarup',
    linkedin: 'https://www.linkedin.com/in/b-r-n-swarup',
    whatsapp: 'https://wa.me/917075157392?text=Hello%20I%20visited%20your%20portfolio!',
  },
  footer: {
    brand: 'BRNSWARUP',
    tagline: 'MERN Full Stack Developer',
    copyright: '© 2026 B.R.N.SWARUP. All rights reserved.',
    subtext: 'Built with React & Spline 3D',
  },
};

function mergeContent(parsed) {
  if (!parsed || typeof parsed !== 'object') return defaultContent;
  return {
    hero: { ...defaultContent.hero, ...parsed.hero },
    about: { ...defaultContent.about, ...parsed.about },
    skills: { ...defaultContent.skills, ...parsed.skills },
    projects: { ...defaultContent.projects, ...parsed.projects },
    experience: { ...defaultContent.experience, ...parsed.experience },
    contact: { ...defaultContent.contact, ...parsed.contact },
    footer: { ...defaultContent.footer, ...parsed.footer },
  };
}

export function loadPortfolioContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    return mergeContent(JSON.parse(raw));
  } catch {
    return defaultContent;
  }
}

export function savePortfolioContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function clearPortfolioContent() {
  localStorage.removeItem(STORAGE_KEY);
}

export async function fetchPortfolioContent() {
  if (!supabase) return loadPortfolioContent();
  try {
    const { data, error } = await supabase
      .from(SUPABASE_TABLE)
      .select('data')
      .eq('id', SUPABASE_ROW_ID)
      .maybeSingle();

    if (error || !data?.data) {
      return loadPortfolioContent();
    }
    const merged = mergeContent(data.data);
    savePortfolioContent(merged);
    return merged;
  } catch {
    return loadPortfolioContent();
  }
}

export async function persistPortfolioContent(content) {
  savePortfolioContent(content);
  if (!supabase) return { ok: true };
  try {
    const { error } = await supabase.from(SUPABASE_TABLE).upsert(
      {
        id: SUPABASE_ROW_ID,
        data: content,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Failed to save to Supabase' };
  }
}

export async function resetPortfolioContent() {
  clearPortfolioContent();
  if (!supabase) return { ok: true };
  return persistPortfolioContent(defaultContent);
}
