const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');
const connectDB = require('./config/db');

dotenv.config();

const questions = [
  // Behavioral Questions
  {
    category: 'behavioral',
    difficulty: 'easy',
    question: 'Tell me about yourself.',
    sampleAnswer: 'I am a software developer with 3 years of experience in web development. I graduated from XYZ University with a degree in Computer Science. I am passionate about building user-friendly applications and have worked with technologies like React, Node.js, and Python. In my current role, I lead a small team and have successfully delivered multiple projects on time.',
    tips: ['Keep it professional and relevant', 'Follow the present-past-future format', 'Keep it under 2 minutes'],
    keywords: ['experience', 'skills', 'education', 'passionate', 'projects', 'team']
  },
  {
    category: 'behavioral',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'How do you typically handle tight deadlines?',
    sampleAnswer: 'I prioritize tasks, communicate with stakeholders, and focus on delivering the most important features first.',
    tips: ['Show organization skills', 'Mention communication', 'Highlight prioritization'],
    keywords: ['prioritize', 'communicate', 'focus', 'deadlines'],
    options: [
      {
        text: 'I work overtime and sacrifice quality to meet the deadline',
        outcome: 'Poor choice. Sacrificing quality can lead to more problems later. Better to communicate early and prioritize effectively.',
        score: 2
      },
      {
        text: 'I prioritize tasks, communicate with stakeholders, and focus on the most critical features',
        outcome: 'Excellent approach! This shows strong project management and communication skills.',
        score: 9
      },
      {
        text: 'I ignore the deadline and continue working at my normal pace',
        outcome: 'Not ideal. Deadlines are important in professional environments. Better to discuss extensions or reprioritize.',
        score: 3
      },
      {
        text: 'I ask for help from colleagues to distribute the workload',
        outcome: 'Good strategy! Collaboration and asking for help shows teamwork and resourcefulness.',
        score: 8
      }
    ]
  },
  {
    category: 'behavioral',
    difficulty: 'easy',
    question: 'Why do you want to work at our company?',
    sampleAnswer: 'I have been following your company for a while and I am impressed by your innovative approach to solving real-world problems. Your company culture of collaboration and continuous learning aligns with my values. I believe my skills in full-stack development would contribute to your team, and I am excited about the opportunity to work on impactful projects that reach millions of users.',
    tips: ['Research the company beforehand', 'Connect your values to theirs', 'Be specific about what attracts you'],
    keywords: ['innovative', 'culture', 'values', 'contribute', 'growth', 'mission']
  },
  {
    category: 'behavioral',
    difficulty: 'medium',
    type: 'multiple-choice',
    question: 'How would you handle a disagreement with a colleague about project approach?',
    sampleAnswer: 'I would listen to their perspective, present my reasoning with data, and find a compromise or escalate to management if needed.',
    tips: ['Show emotional intelligence', 'Demonstrate communication skills', 'Focus on collaboration'],
    keywords: ['listen', 'communication', 'compromise', 'collaboration', 'perspective'],
    options: [
      {
        text: 'Immediately escalate to management without discussion',
        outcome: 'Not ideal. Try to resolve conflicts at the team level first.',
        score: 3
      },
      {
        text: 'Listen to their perspective, present my reasoning, and find a compromise',
        outcome: 'Excellent! This shows strong communication and collaboration skills.',
        score: 9
      },
      {
        text: 'Insist on my approach since I know I\'m right',
        outcome: 'Poor choice. Being inflexible can damage team relationships.',
        score: 2
      },
      {
        text: 'Avoid the conflict by doing both approaches',
        outcome: 'May work sometimes, but can waste resources. Better to discuss and decide.',
        score: 5
      }
    ]
  },
  {
    category: 'behavioral',
    difficulty: 'medium',
    question: 'Tell me about a time you disagreed with a team member. How did you resolve it?',
    sampleAnswer: 'During a project planning phase, a colleague and I disagreed on the architecture approach. They wanted a monolithic design while I advocated for microservices. Instead of arguing, I suggested we both prepare pros and cons lists. We presented our cases to the team objectively. After discussion, we agreed on a hybrid approach that combined the simplicity of a monolith with the scalability of key microservices. This taught me the value of constructive dialogue and compromise.',
    tips: ['Stay professional', 'Show emotional intelligence', 'Focus on the resolution'],
    keywords: ['disagreement', 'communication', 'compromise', 'professional', 'resolution', 'team', 'objective']
  },
  {
    category: 'behavioral',
    difficulty: 'hard',
    question: 'Describe a situation where you had to lead a project under tight deadlines with limited resources.',
    sampleAnswer: 'I was asked to deliver a client dashboard in 3 weeks with only 2 developers instead of the planned 4. I immediately prioritized features using MoSCoW method, identified the MVP scope, and set up daily standups for quick blockers resolution. I negotiated with stakeholders to defer non-critical features. I also contributed code myself to accelerate delivery. We delivered the MVP on time, and the client was impressed. The deferred features were added in the next sprint. This experience strengthened my prioritization and leadership skills.',
    tips: ['Show leadership and prioritization', 'Demonstrate resourcefulness', 'Highlight measurable outcomes'],
    keywords: ['leadership', 'prioritization', 'deadline', 'resources', 'delegation', 'outcome', 'MVP', 'stakeholders']
  },

  // Technical Questions
  {
    category: 'technical',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'What is the difference between let, const, and var in JavaScript?',
    sampleAnswer: 'var is function-scoped, can be redeclared and updated, and is hoisted. let is block-scoped, can be updated but not redeclared within the same scope, and is not hoisted in a usable way. const is also block-scoped but cannot be updated or redeclared after initialization. Best practice is to use const by default and let when reassignment is needed, while avoiding var in modern JavaScript.',
    tips: ['Give clear definitions', 'Provide examples if possible', 'Mention best practices'],
    keywords: ['scope', 'block-scoped', 'function-scoped', 'hoisting', 'redeclare', 'const', 'let', 'var'],
    options: [
      {
        text: 'They all work the same way, just different syntax',
        outcome: 'Incorrect. Each has different scoping rules and behaviors.',
        score: 1
      },
      {
        text: 'var is function-scoped, let and const are block-scoped',
        outcome: 'Correct! This is the key difference in scoping behavior.',
        score: 9
      },
      {
        text: 'const can be reassigned, let cannot',
        outcome: 'Wrong. const cannot be reassigned, let can be updated but not redeclared.',
        score: 2
      },
      {
        text: 'They only differ in naming conventions',
        outcome: 'Not accurate. They have significant behavioral differences.',
        score: 1
      }
    ]
  },
  {
    category: 'technical',
    difficulty: 'easy',
    question: 'Explain the concept of RESTful APIs.',
    sampleAnswer: 'REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP methods like GET, POST, PUT, and DELETE to perform CRUD operations on resources identified by URLs. Key principles include statelessness (each request contains all needed information), client-server separation, uniform interface, and resource-based URLs. For example, GET /api/users retrieves all users, while POST /api/users creates a new user.',
    tips: ['Cover the HTTP methods', 'Explain the key principles', 'Give practical examples'],
    keywords: ['REST', 'HTTP', 'GET', 'POST', 'PUT', 'DELETE', 'stateless', 'resources', 'CRUD']
  },
  {
    category: 'technical',
    difficulty: 'medium',
    question: 'Explain how the virtual DOM works in React.',
    sampleAnswer: 'The Virtual DOM is a lightweight JavaScript representation of the actual DOM. When state changes occur in a React component, React creates a new Virtual DOM tree and compares it with the previous one using a diffing algorithm (reconciliation). It identifies the minimal set of changes needed and batch-updates only those specific parts of the real DOM. This process is more efficient than directly manipulating the DOM because DOM operations are expensive, while manipulating JavaScript objects (Virtual DOM) is fast.',
    tips: ['Explain the problem it solves', 'Describe the diffing algorithm', 'Mention reconciliation'],
    keywords: ['virtual DOM', 'diffing', 'reconciliation', 'state', 'performance', 'batch', 'render', 'component']
  },
  {
    category: 'technical',
    difficulty: 'medium',
    question: 'What are closures in JavaScript and why are they useful?',
    sampleAnswer: 'A closure is a function that has access to variables from its outer (enclosing) function scope, even after the outer function has returned. This happens because JavaScript functions form closures by retaining references to their lexical scope. Closures are useful for data privacy, creating factory functions, implementing modules, and maintaining state in callbacks. For example, a counter function that increments a private variable uses closure to keep that variable accessible yet private.',
    tips: ['Define clearly with an example', 'Explain practical use cases', 'Mention lexical scoping'],
    keywords: ['closure', 'scope', 'lexical', 'function', 'variable', 'private', 'enclosing', 'state']
  },
  {
    category: 'technical',
    difficulty: 'hard',
    question: 'Explain the concept of database indexing and how it improves query performance.',
    sampleAnswer: 'Database indexing creates a data structure (typically B-tree or hash index) that allows the database engine to find rows faster without scanning the entire table. An index works like a book index — instead of reading every page, you look up the topic in the index to find the exact page. Indexes improve SELECT query performance but add overhead to INSERT, UPDATE, and DELETE operations since the index must also be updated. Types include primary, secondary, composite, and covering indexes. The trade-off is between read performance and write performance plus storage space.',
    tips: ['Use an analogy to explain', 'Discuss trade-offs', 'Mention different types of indexes'],
    keywords: ['index', 'B-tree', 'performance', 'query', 'scan', 'trade-off', 'composite', 'covering']
  },

  // HR Questions
  {
    category: 'hr',
    difficulty: 'easy',
    question: 'What are your salary expectations?',
    sampleAnswer: 'Based on my research of the market rate for this role and considering my experience and skills, I am looking for a salary in the range of X to Y. However, I am open to discussion and would like to understand the complete compensation package including benefits, bonuses, and growth opportunities before finalizing a number. I am more focused on finding the right role where I can contribute and grow.',
    tips: ['Do market research beforehand', 'Give a range, not a fixed number', 'Consider the full package'],
    keywords: ['market rate', 'research', 'range', 'benefits', 'compensation', 'flexible', 'growth']
  },
  {
    category: 'hr',
    difficulty: 'easy',
    question: 'Where do you see yourself in 5 years?',
    sampleAnswer: 'In 5 years, I see myself having grown into a senior technical role where I can mentor junior developers and contribute to architectural decisions. I want to deepen my expertise in cloud technologies and distributed systems. I am also interested in taking on more leadership responsibilities, potentially leading a team. I believe this company offers the right environment and opportunities for this kind of professional growth.',
    tips: ['Align with the company growth', 'Show ambition but be realistic', 'Mention skill development'],
    keywords: ['growth', 'senior', 'leadership', 'mentor', 'expertise', 'development', 'goals']
  },
  {
    category: 'hr',
    difficulty: 'medium',
    question: 'What is your biggest weakness?',
    sampleAnswer: 'I tend to be a perfectionist, which sometimes leads me to spend more time on tasks than necessary. I have been actively working on this by setting time limits for tasks and adopting the "good enough" principle for initial iterations. I have also learned to leverage code reviews and feedback from peers to balance quality with efficiency. This self-awareness has actually helped me improve my time management significantly.',
    tips: ['Be genuine but strategic', 'Show self-awareness', 'Demonstrate how you are improving'],
    keywords: ['weakness', 'self-aware', 'improving', 'growth', 'strategy', 'balance', 'feedback']
  },
  {
    category: 'hr',
    difficulty: 'hard',
    question: 'How would you handle an ethical dilemma involving a colleague?',
    sampleAnswer: 'I would first gather the facts and ensure I understood the situation clearly. Then I would raise the issue privately with the colleague, focusing on the impact and the need to follow company policy. If the issue continued, I would escalate it to the appropriate manager or HR while maintaining professionalism and confidentiality. I believe handling ethical concerns carefully is important for trust and for protecting the team and company reputation.',
    tips: ['Stay professional', 'Focus on facts', 'Mention escalation if needed'],
    keywords: ['ethical', 'dilemma', 'professionalism', 'confidentiality', 'escalate', 'policy', 'trust']
  },
  {
    category: 'hr',
    difficulty: 'hard',
    question: 'Describe a time when you had to give difficult feedback to a peer or manager.',
    sampleAnswer: 'I once had to provide feedback to a peer whose work quality was affecting our sprint goals. I scheduled a private meeting, started by highlighting strengths, and then clearly explained the specific issues and their impact on the team. I asked for their perspective and we agreed on a plan for improvement with checkpoints. The outcome was better collaboration, higher-quality work, and improved delivery timelines. This taught me the value of empathy and clarity when giving difficult feedback.',
    tips: ['Use a real example', 'Highlight communication skills', 'Show positive outcome'],
    keywords: ['feedback', 'empathy', 'communication', 'improvement', 'collaboration', 'plan', 'outcome']
  },

  // Situational Questions
  {
    category: 'situational',
    difficulty: 'easy',
    question: 'What would you do if you received conflicting instructions from two managers?',
    sampleAnswer: 'I would first try to understand the full context of both instructions and identify where the conflict lies. Then I would schedule a brief meeting with both managers to discuss the priorities and clarify which task takes precedence. If they cannot meet together, I would communicate transparently with each about the conflict and ask for guidance on prioritization. The goal is to ensure alignment and avoid wasting effort on conflicting tasks.',
    tips: ['Show diplomacy', 'Emphasize communication', 'Focus on resolution'],
    keywords: ['communication', 'prioritize', 'clarify', 'alignment', 'transparent', 'resolve', 'managers']
  },
  {
    category: 'situational',
    difficulty: 'medium',
    question: 'How would you handle a situation where a critical feature needs to be delivered but you discover a major bug just before the deadline?',
    sampleAnswer: 'First, I would assess the severity of the bug and its impact on users. If it is a critical bug, I would immediately inform the project manager and stakeholders about the situation. I would propose options: either delay the release to fix the bug, deploy with a workaround and a hotfix plan, or deploy the feature minus the affected component. I would recommend the safest option based on risk assessment. Transparency and quick communication are key in such situations.',
    tips: ['Assess impact first', 'Communicate immediately', 'Propose solutions, not just problems'],
    keywords: ['assess', 'communicate', 'stakeholders', 'options', 'risk', 'workaround', 'transparency']
  },
  {
    category: 'situational',
    difficulty: 'hard',
    question: 'You discover that a senior colleague is not following security best practices in their code. What do you do?',
    sampleAnswer: 'I would approach the situation with respect and professionalism. First, I would privately discuss my concerns with the colleague, framing it as a collaborative improvement rather than criticism. I would point out specific security risks and their potential impact, referencing industry standards. If the behavior continues, I would escalate to the team lead or security team, as security vulnerabilities affect the entire organization. Through this process, I might also suggest a team-wide security review or training session to improve practices collectively.',
    tips: ['Be respectful and private', 'Focus on the issue, not the person', 'Know when to escalate'],
    keywords: ['security', 'respect', 'private', 'escalate', 'standards', 'risk', 'collaborative', 'professional']
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log(`✅ Database seeded with ${questions.length} questions`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDB();
