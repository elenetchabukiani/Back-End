const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// JSON Middleware
app.use(express.json());

// მთავარი route - API-ს მოკლე აღწერა
app.get('/', (req, res) => {
  res.json({
    message: 'მოგესალმებით Express.js API-ში!',
    endpoints: {
      user: 'GET /api/user (ინფორმაცია მომხმარებლის შესახებ)',
      projects: 'GET /api/projects (პროექტების მასივი)',
      skills: 'GET /api/skills (უნარ-ჩვევების მასივი)'
    }
  });
});

// 1. პირველი GET მეთოდი: აბრუნებს ინფორმაციას მომხმარებლის შესახებ
app.get('/api/user', (req, res) => {
  const user = {
    id: 1,
    name: 'ლევან ჩაბუკიანი',
    username: 'levan_ch',
    email: 'levan@example.com',
    role: 'Full Stack Developer',
    location: 'თბილისი, საქართველო',
    bio: 'დაინტერესებული ვარ თანამედროვე ვებ-ტექნოლოგიებითა და ბექენდ დეველოპმენტით.',
    joinedAt: '2024-01-15'
  };

  res.json({
    success: true,
    data: user
  });
});

// 2. მეორე GET მეთოდი: აბრუნებს პროექტების მასივს
app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      name: 'E-Commerce პლატფორმა',
      description: 'ონლაინ მაღაზია Express-სა და React-ზე, გადახდის სისტემების ინტეგრაციით.',
      technologies: ['Node.js', 'Express', 'React', 'MongoDB'],
      status: 'Completed',
      year: 2025
    },
    {
      id: 2,
      name: 'Task Management System',
      description: 'დავალებების მართვის აპლიკაცია რეალურ დროში განახლებებით.',
      technologies: ['Node.js', 'Express', 'Socket.io', 'PostgreSQL'],
      status: 'In Progress',
      year: 2026
    },
    {
      id: 3,
      name: 'AI Chatbot API',
      description: 'ჭკვიანი ასისტენტის სერვისი LLM API-ების ინტეგრაციით.',
      technologies: ['Node.js', 'Express', 'Gemini API'],
      status: 'Completed',
      year: 2026
    }
  ];

  res.json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// 3. მესამე GET მეთოდი (სურვილისამებრ): აბრუნებს დეველოპერის უნარების (Skills) სიას
app.get('/api/skills', (req, res) => {
  const skills = [
    { category: 'Backend', items: ['Node.js', 'Express.js', 'REST API', 'GraphQL'] },
    { category: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
    { category: 'Frontend', items: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'HTML5/CSS3'] },
    { category: 'DevOps & Tools', items: ['Git', 'Docker', 'Postman', 'Linux'] }
  ];

  res.json({
    success: true,
    data: skills
  });
});

// სერვერის გაშვება
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
