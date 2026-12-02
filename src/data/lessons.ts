import type { Lesson, UpcomingLesson } from './types'

export const lessons: Lesson[] = [
  {
    day: 1,
    slug: 'sdlc',
    title: 'Software Development Life Cycle',
    date: '2025-12-09',
    accent: 'indigo',
    summary:
      'A structured process used to design, develop, and test high-quality software — the step-by-step path from idea to maintenance.',
    blocks: [
      {
        type: 'text',
        title: 'What is SDLC?',
        body: 'SDLC is a methodology that guides the entire software development process from idea to deployment and maintenance. Its main goal is to deliver high-quality, reliable, and user-friendly software efficiently.',
      },
      {
        type: 'steps',
        title: 'Stages of the SDLC',
        items: [
          {
            title: 'Requirement Gathering & Analysis',
            body: 'Developers, clients, and stakeholders discuss what the software should do. All user requirements are gathered and feasibility is analyzed.',
          },
          {
            title: 'System Design',
            body: 'System architecture, database design, UI layouts, and diagrams are planned before development begins.',
          },
          { title: 'Development & Coding', body: 'Programmers write the actual code based on approved designs to build the system.' },
          { title: 'Testing', body: 'The system is tested to identify bugs and ensure it meets all requirements.' },
          {
            title: 'Deployment',
            body: 'The software is released to users after final approval. It may be a full release or a beta launch.',
          },
          {
            title: 'Maintenance',
            body: 'Continuous updates, bug fixes, and improvements are performed to keep the system running smoothly.',
          },
        ],
      },
    ],
    quiz: {
      title: 'SDLC Quiz',
      questions: [
        { question: 'What does SDLC stand for?', options: ['Software Data Life Cycle', 'Software Development Life Cycle', 'System Data Life Cycle', 'Software Design Life Cycle'], answer: 1 },
        { question: 'What is the first stage of SDLC?', options: ['Testing', 'Maintenance', 'Requirement Gathering', 'Deployment'], answer: 2 },
        { question: 'Which stage involves system planning?', options: ['Development', 'System Design', 'Testing', 'Deployment'], answer: 1 },
        { question: 'Where does coding happen?', options: ['Design', 'Testing', 'Deployment', 'Development'], answer: 3 },
        { question: 'Bugs are found in which stage?', options: ['Deployment', 'Testing', 'Maintenance', 'Design'], answer: 1 },
        { question: 'Software is delivered to users in?', options: ['Testing', 'Deployment', 'Design', 'Coding'], answer: 1 },
        { question: 'Updates and fixes are done in?', options: ['Maintenance', 'Development', 'Design', 'Testing'], answer: 0 },
        { question: 'SDLC is a type of?', options: ['Device', 'Software', 'Process', 'Language'], answer: 2 },
        { question: 'User requirements are collected in?', options: ['Testing', 'Design', 'Deployment', 'Requirement Gathering'], answer: 3 },
        { question: 'What is the last stage of SDLC?', options: ['Testing', 'Design', 'Maintenance', 'Development'], answer: 2 },
      ],
    },
  },
  {
    day: 2,
    slug: 'agile-scrum',
    title: 'Agile & Scrum',
    date: '2025-12-10',
    accent: 'emerald',
    summary:
      'Agile is an iterative methodology for continuous delivery and improvement. Scrum is a framework under Agile that helps teams organize, prioritize, and deliver frequently.',
    blocks: [
      {
        type: 'text',
        title: 'What is Agile?',
        body: 'Agile emphasizes adaptive planning, rapid execution, and ongoing evaluation. It allows teams to respond quickly to changes and gather feedback efficiently.',
      },
      {
        type: 'accordion',
        title: 'Scrum Roles',
        items: [
          {
            title: 'Product Owner',
            summary: 'Manages product backlog, prioritizes work, gathers feedback.',
            body: 'The Product Owner ensures the team is building the right features and delivers maximum value.',
          },
          {
            title: 'Scrum Master',
            summary: 'Supports team, removes obstacles, facilitates Scrum events.',
            body: 'The Scrum Master coaches the team, ensures smooth workflow, and maintains transparency.',
          },
          {
            title: 'Development Team',
            summary: 'Builds the product, collaborates, self-organizes.',
            body: 'Small, skilled teams work closely to deliver increments and reflect on improvements.',
          },
        ],
      },
      {
        type: 'accordion',
        title: 'Scrum Artifacts',
        items: [
          {
            title: 'Product Backlog',
            body: 'The main list of features, requirements, enhancements, and fixes. Constantly updated and prioritized by the Product Owner.',
          },
          { title: 'Sprint Backlog', body: 'Selected items from the product backlog that the team will work on during the sprint.' },
          { title: 'Increment', body: 'The usable product delivered at the end of the sprint, demonstrated during the sprint review.' },
        ],
      },
      {
        type: 'steps',
        title: 'Scrum Events',
        items: [
          { title: 'Backlog Grooming', body: 'Product Owner updates and prioritizes backlog items.' },
          { title: 'Sprint Planning', body: 'Team plans work for the sprint under guidance of the Scrum Master.' },
          { title: 'Sprint Execution', body: 'Team works collaboratively to complete tasks.' },
          { title: 'Daily Scrum', body: 'Quick daily meeting to review progress and remove blockers.' },
          { title: 'Sprint Review', body: 'Team presents completed work to stakeholders.' },
          { title: 'Sprint Retrospective', body: 'Team reflects on successes and areas to improve.' },
        ],
      },
    ],
    quiz: {
      title: 'Agile & Scrum Quiz',
      questions: [
        { question: 'What is Agile?', options: ['Waterfall methodology', 'Iterative methodology for continuous improvement', 'Coding standard', 'Testing tool'], answer: 1 },
        { question: 'Scrum is part of Agile?', options: ['Yes', 'No', 'Optional', 'Only for coding'], answer: 0 },
        { question: 'Who manages the product backlog?', options: ['Scrum Master', 'Product Owner', 'Development Team', 'Stakeholders'], answer: 1 },
        { question: 'Who facilitates Scrum events?', options: ['Product Owner', 'Development Team', 'Scrum Master', 'Stakeholder'], answer: 2 },
        { question: 'What does the Development Team do?', options: ['Plan sprints', 'Manage backlog', 'Facilitate meetings', 'Builds the product collaboratively'], answer: 3 },
        { question: 'What is the Sprint Backlog?', options: ['Completed tasks', 'Selected items for the current sprint', 'Product backlog', 'Daily tasks'], answer: 1 },
        { question: 'What is the Increment?', options: ['Backlog items', 'Sprint plan', 'Usable product delivered at sprint end', 'Team report'], answer: 2 },
        { question: 'What is the purpose of the Daily Scrum?', options: ['Review progress and remove blockers', 'Deliver product', 'Update backlog', 'Sprint retrospective'], answer: 0 },
        { question: 'When is the Sprint Review held?', options: ['During sprint', 'End of sprint', 'Planning', 'Daily'], answer: 1 },
        { question: 'What happens in the Sprint Retrospective?', options: ['Product planning', 'Sprint execution', 'Backlog grooming', 'Reflect and improve team process'], answer: 3 },
      ],
    },
  },
  {
    day: 3,
    slug: 'git-github',
    title: 'Git & GitHub',
    date: '2025-12-15',
    accent: 'violet',
    summary:
      'Git is a distributed version control system for tracking changes and collaborating safely. GitHub hosts Git repositories and enables collaboration.',
    contributors: [
      { name: 'Charles Pura', github: 'charlespura' },
      { name: 'Jericho Maghilom', github: 'bossecho' },
    ],
    blocks: [
      {
        type: 'text',
        title: 'What is Version Control?',
        body: 'Version control (also called source control or revision control) is software that tracks revisions, manages project files, and helps teams collaborate without overwriting work.',
        bullets: [
          'Tracks all code changes',
          'Prevents data loss with backups',
          'Allows teamwork without conflicts',
          'Helps resolve merge conflicts',
          'Supports safe experimentation with branches',
          'Improves collaboration and organization',
        ],
      },
      {
        type: 'text',
        title: 'What is Git?',
        body: 'Git is a distributed version control system that allows developers to create multiple branches of a project, experiment safely, and merge changes efficiently. It is fast, flexible, and open-source.',
      },
      {
        type: 'accordion',
        title: 'Key Concepts of Git',
        items: [
          { title: 'Repository', body: 'A folder where Git tracks your project and its complete history.' },
          { title: 'Clone', body: 'Creates a local copy of a remote repository.' },
          { title: 'Commit', body: 'Saves a snapshot of staged changes in the repository history.' },
          { title: 'Branch', body: 'Allows work on different features or versions at the same time.' },
          { title: 'Pull', body: 'Fetches and integrates the latest changes from a remote repository.' },
          { title: 'Push', body: 'Uploads local commits to a remote repository.' },
        ],
      },
      {
        type: 'steps',
        title: 'Working with Git',
        items: [
          { title: 'Initialize Git in a folder to create a repository' },
          { title: 'Git creates a hidden folder to track changes' },
          { title: 'Files become modified when changed, added, or deleted' },
          { title: 'Select modified files to stage' },
          { title: 'Commit staged files to save a permanent snapshot' },
          { title: 'View full commit history and revert if needed' },
          { title: 'Git tracks changes instead of storing full file copies' },
        ],
      },
      {
        type: 'commands',
        title: 'Core Git Commands',
        items: [
          { cmd: 'git init', body: 'Initialize a new Git repository.' },
          { cmd: 'git add .', body: 'Stage all modified files.' },
          { cmd: 'git commit -m "message"', body: 'Save a snapshot of staged changes.' },
          { cmd: 'git status', body: 'Check file and staging status.' },
          { cmd: 'git pull', body: 'Fetch and merge remote changes.' },
          { cmd: 'git push', body: 'Upload commits to GitHub.' },
        ],
      },
      {
        type: 'flow',
        title: 'Git Workflow',
        caption: 'Edit Files → Stage → Commit → Push → Pull Request → Merge',
        steps: ['Working Directory', 'Staging Area', 'Repository', 'GitHub'],
      },
      {
        type: 'cards',
        title: 'Benefits of Git',
        items: [
          { title: 'Flexible Workflows', body: 'Supports feature branching, GitFlow, trunk-based development, and more.' },
          { title: 'Fast & Reliable', body: 'Local repositories allow instant access and offline commits.' },
          { title: 'Collaborative', body: 'Branching and pull requests enable safe collaboration and reviews.' },
        ],
      },
      {
        type: 'cards',
        title: 'GitHub Essentials',
        items: [
          { title: 'Repositories', body: 'Store project code, history, and branches.' },
          { title: 'Pull Requests', body: 'Request to merge changes with reviews.' },
          { title: 'Issues', body: 'Track bugs, features, and discussions.' },
        ],
      },
    ],
    quiz: {
      title: 'Git & GitHub Quiz',
      timeLimit: 60,
      questions: [
        { question: 'What is version control?', options: ['Programming language', 'Software that tracks and manages changes', 'IDE tool', 'Database'], answer: 1 },
        { question: 'Git is what type of system?', options: ['Centralized', 'Cloud-only', 'Distributed version control system', 'Text editor'], answer: 2 },
        { question: 'What command creates a repository?', options: ['git init', 'git clone', 'git commit', 'git status'], answer: 0 },
        { question: 'What does git add do?', options: ['Deletes files', 'Stages changes', 'Pushes code', 'Creates branches'], answer: 1 },
        { question: 'What does git commit do?', options: ['Uploads code', 'Stages files', 'Saves a snapshot of changes', 'Merges branches'], answer: 2 },
        { question: 'What is a branch?', options: ['Folder', 'Backup', 'Commit', 'A parallel version of the project'], answer: 3 },
        { question: 'Which command uploads changes?', options: ['git push', 'git pull', 'git fetch', 'git status'], answer: 0 },
        { question: 'Which command downloads updates?', options: ['git init', 'git pull', 'git add', 'git merge'], answer: 1 },
        { question: 'What is GitHub mainly used for?', options: ['Writing code', 'Testing apps', 'Hosting Git repositories', 'Designing UI'], answer: 2 },
        { question: 'What feature helps review code?', options: ['Commits', 'Branches', 'Issues', 'Pull Requests'], answer: 3 },
      ],
    },
  },
  {
    day: 4,
    slug: 'requirements-analysis',
    title: 'Requirements Analysis',
    accent: 'orange',
    summary:
      'A crucial phase where stakeholder needs are identified, analyzed, documented, and validated to ensure project success.',
    blocks: [
      {
        type: 'text',
        title: 'What is Requirement Analysis?',
        body: 'Requirement Analysis is the process of identifying and documenting the needs and expectations of stakeholders. It ensures that the development team clearly understands what the software must do and the constraints it must meet, reducing misunderstandings and costly changes later.',
      },
      {
        type: 'cards',
        title: 'Types of Requirements',
        items: [
          {
            title: 'Functional Requirements',
            body: 'Describe what the system should do — its core features and actions.',
            example: 'The system must allow users to transfer funds.',
          },
          {
            title: 'Non-Functional Requirements',
            body: 'Describe how the system performs, focusing on quality attributes.',
            example: 'The system should handle 1,000 transactions per minute.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'Requirement Analysis Process',
        items: [
          { title: 'Identify Stakeholders & Needs', body: 'Understand who is affected.' },
          { title: 'Gather Requirements', body: 'Collect system features and performance needs.' },
          { title: 'Analyze & Prioritize', body: 'Decide what is essential first.' },
          { title: 'Document Requirements', body: 'Write everything clearly.' },
          { title: 'Validate Requirements', body: 'Review with stakeholders.' },
          { title: 'Create Use Cases / User Stories', body: 'Define user interactions.' },
          { title: 'Get Sign-Off', body: 'Stakeholders approve before development.' },
          { title: 'Manage Changes', body: 'Update requirements when feedback arises.' },
        ],
      },
      {
        type: 'cards',
        title: 'Requirement Analysis Techniques',
        items: [
          { label: 'Diagram', title: 'DFD', body: 'Visualizes data flow within the system.' },
          { label: 'Diagram', title: 'ERD', body: 'Shows relationships between data entities.' },
          { label: 'Diagram', title: 'UML', body: 'Standard diagrams for system design.' },
          { label: 'Design', title: 'Prototyping', body: 'UI/UX mockups to gather feedback.' },
          { label: 'Process', title: 'BPMN', body: 'Models business workflows.' },
          { label: 'Tracking', title: 'RTM', body: 'Ensures all requirements are tested.' },
        ],
      },
      {
        type: 'checklist',
        title: 'Challenges in Requirement Analysis',
        tone: 'warn',
        items: [
          'Ambiguous requirements',
          'Incomplete requirements',
          'Changing requirements',
          'Misaligned stakeholders',
          'Overlooking non-functional requirements',
        ],
      },
      {
        type: 'checklist',
        title: 'Best Practices',
        tone: 'good',
        items: [
          'Involve stakeholders early',
          'Be clear and specific',
          'Prioritize requirements',
          'Use visuals',
          'Review regularly',
          'Document everything',
          'Include functional & non-functional needs',
        ],
      },
    ],
    quiz: {
      title: 'Requirements Analysis Quiz',
      timeLimit: 60,
      questions: [
        { question: 'What is the main purpose of requirement analysis?', options: ['Write code', 'Identify and document stakeholder needs', 'Test software', 'Deploy systems'], answer: 1 },
        { question: 'Functional requirements describe:', options: ['System speed', 'Security rules', 'What the system should do', 'Hardware needs'], answer: 2 },
        { question: 'Non-functional requirements focus on:', options: ['Features', 'Performance and quality attributes', 'UI colors', 'User roles'], answer: 1 },
        { question: 'What is the first step in requirement analysis?', options: ['Identify stakeholders', 'Write test cases', 'Code features', 'Deploy system'], answer: 0 },
        { question: 'Which step decides what is essential first?', options: ['Validation', 'Documentation', 'Gathering', 'Analyze & prioritize'], answer: 3 },
        { question: 'What is a use case?', options: ['Database table', 'Test script', 'Description of user interaction', 'UML class'], answer: 2 },
        { question: 'What does a Data Flow Diagram show?', options: ['UI design', 'Data flow in a system', 'Database schema', 'User stories'], answer: 1 },
        { question: 'What does an RTM ensure?', options: ['All requirements are tested', 'Fast deployment', 'Better UI', 'Less coding'], answer: 0 },
        { question: 'Which is a common challenge?', options: ['Too much testing', 'Clear requirements', 'Stable scope', 'Ambiguous requirements'], answer: 3 },
        { question: 'Which is a best practice?', options: ['Ignore feedback', 'Involve stakeholders early', 'Skip documentation', 'Code first'], answer: 1 },
      ],
    },
  },
]

/** Curriculum days that don't have a written lesson page yet. */
export const upcoming: UpcomingLesson[] = [
  { day: 5, title: 'Documentation' },
  { day: 6, title: 'HTML5', labs: ['contact-form'] },
  { day: 7, title: 'CSS3' },
  { day: 8, title: 'Responsive Design', labs: ['responsive-layout', 'login'] },
  { day: 9, title: 'Bootstrap / Tailwind' },
  { day: 10, title: 'Responsive Project' },
  { day: 11, title: 'JavaScript Basics', labs: ['js-function', 'login'] },
  { day: 12, title: 'Events & Validation', labs: ['contact-form'] },
  { day: 13, title: 'API & JSON', labs: ['json-users'] },
  { day: 14, title: 'Framework Intro' },
  { day: 15, title: 'Interactive Website' },
  { day: 16, title: 'Backend Basics' },
  { day: 17, title: 'Database CRUD', labs: ['palengke-kiosk'] },
  { day: 18, title: 'Authentication' },
  { day: 19, title: 'Final Project Dev' },
  { day: 20, title: 'Final Presentation' },
]

export const getLesson = (slug: string) => lessons.find((l) => l.slug === slug)
