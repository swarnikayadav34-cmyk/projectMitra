import {
  initialStudents,
  initialProjects,
  initialTeams,
  initialApplications,
  initialNotifications,
  aiIdeaTemplates
} from './mockData';

const STORAGE_KEYS = {
  USERS: 'pm_users',
  CURRENT_USER: 'pm_current_user',
  TOKEN: 'pm_auth_token',
  PROJECTS: 'pm_projects',
  TEAMS: 'pm_teams',
  APPLICATIONS: 'pm_applications',
  NOTIFICATIONS: 'pm_notifications'
};

// Seed initial state if missing
const initStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialStudents));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(initialProjects));
  }
  if (!localStorage.getItem(STORAGE_KEYS.TEAMS)) {
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(initialTeams));
  }
  if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(initialApplications));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(initialNotifications));
  }
};

initStorage();

export const mockStorage = {
  // Auth & User
  getCurrentUser() {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // fallback
      }
    }
    // Default logged in demo student is Aarav Sharma (std-1)
    const defaultUser = initialStudents[0];
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(defaultUser));
    if (!localStorage.getItem(STORAGE_KEYS.TOKEN)) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, 'demo-jwt-token-aarav-sharma-2026');
    }
    return defaultUser;
  },

  setCurrentUser(user, token) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    if (token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    }
  },

  clearAuth() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },

  login(email, password) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    
    // If not found in mock list, create on the fly so any student email can log in during tests
    if (!user) {
      user = {
        id: 'std-' + Date.now(),
        fullName: email.split('@')[0].replace('.', ' ').toUpperCase(),
        email: email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        collegeName: 'National Institute of Technology',
        branch: 'Computer Science',
        academicYear: '3rd Year',
        about: 'Passionate developer and student innovator building future-ready applications.',
        technicalSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js'],
        interests: ['Web Development', 'AI', 'Cloud Computing'],
        githubUrl: 'https://github.com',
        linkedinUrl: 'https://linkedin.com',
        matchScore: 90,
        status: 'Ready to collaborate',
        completedProjects: 1
      };
      users.push(user);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    
    const token = 'jwt-mock-token-' + Date.now();
    this.setCurrentUser(user, token);
    return { user, token };
  },

  register(userData) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const existing = users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      throw new Error('A student account with this email already exists.');
    }

    const newUser = {
      id: 'std-' + Date.now(),
      fullName: userData.fullName,
      email: userData.email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      collegeName: userData.collegeName,
      branch: userData.branch,
      academicYear: userData.academicYear,
      about: 'Student at ' + userData.collegeName + ' looking forward to building meaningful projects.',
      technicalSkills: ['React', 'JavaScript', 'HTML/CSS', 'Git'],
      interests: ['Software Engineering', 'Innovation'],
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      matchScore: 85,
      status: 'Open to Collaborate',
      completedProjects: 0
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    const token = 'jwt-mock-token-' + Date.now();
    this.setCurrentUser(newUser, token);
    return { user: newUser, token };
  },

  // Students
  getStudents(params = {}) {
    let list = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter((s) => 
        s.fullName.toLowerCase().includes(q) ||
        s.collegeName.toLowerCase().includes(q) ||
        s.branch.toLowerCase().includes(q) ||
        s.technicalSkills.some((sk) => sk.toLowerCase().includes(q))
      );
    }
    if (params.skill) {
      list = list.filter((s) => s.technicalSkills.some((sk) => sk.toLowerCase() === params.skill.toLowerCase()));
    }
    if (params.academicYear) {
      list = list.filter((s) => s.academicYear === params.academicYear);
    }
    return list;
  },

  getStudentById(id) {
    const list = this.getStudents();
    return list.find((s) => s.id === id) || null;
  },

  updateProfile(id, updateData) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new Error('Student profile not found');
    }
    users[index] = { ...users[index], ...updateData };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.id === id) {
      this.setCurrentUser(users[index]);
    }
    return users[index];
  },

  // Projects
  getProjects(params = {}) {
    let list = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.requiredSkills.some((r) => r.toLowerCase().includes(q))
      );
    }
    if (params.domain && params.domain !== 'All') {
      list = list.filter((p) => p.domain.toLowerCase() === params.domain.toLowerCase());
    }
    if (params.difficulty && params.difficulty !== 'All') {
      list = list.filter((p) => p.difficultyLevel.toLowerCase() === params.difficulty.toLowerCase());
    }
    if (params.technology && params.technology !== 'All') {
      list = list.filter((p) => p.technologies.some((t) => t.toLowerCase() === params.technology.toLowerCase()));
    }
    return list;
  },

  getProjectById(id) {
    const list = this.getProjects();
    return list.find((p) => p.id === id) || null;
  },

  createProject(projectData) {
    const projects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
    const currentUser = this.getCurrentUser();

    const newProject = {
      id: 'proj-' + Date.now(),
      title: projectData.title,
      description: projectData.description,
      problemStatement: projectData.problemStatement,
      domain: projectData.domain || 'Software Engineering',
      technologies: Array.isArray(projectData.technologies) 
        ? projectData.technologies 
        : projectData.technologies.split(',').map((t) => t.trim()),
      difficultyLevel: projectData.difficultyLevel || 'Intermediate',
      requiredTeamSize: Number(projectData.requiredTeamSize) || 3,
      currentTeamSize: 1,
      requiredSkills: Array.isArray(projectData.requiredSkills)
        ? projectData.requiredSkills
        : projectData.requiredSkills.split(',').map((s) => s.trim()),
      rolesAvailable: Array.isArray(projectData.rolesAvailable)
        ? projectData.rolesAvailable
        : projectData.rolesAvailable.split(',').map((r) => r.trim()),
      deadline: projectData.deadline || '2026-12-31',
      creator: {
        id: currentUser.id,
        name: currentUser.fullName,
        college: currentUser.collegeName,
        avatar: currentUser.avatar
      },
      status: 'Recruiting',
      createdAt: new Date().toISOString().split('T')[0]
    };

    projects.unshift(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));

    // Also instantiate a team for the project
    const teams = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMS) || '[]');
    const newTeam = {
      id: 'team-' + Date.now(),
      projectId: newProject.id,
      projectName: newProject.title,
      domain: newProject.domain,
      progressPercentage: 10,
      lead: currentUser.fullName,
      deadline: newProject.deadline,
      description: newProject.description,
      members: [
        {
          id: currentUser.id,
          name: currentUser.fullName,
          role: 'Project Creator & Lead',
          college: currentUser.collegeName,
          avatar: currentUser.avatar,
          joinedDate: 'Just now'
        }
      ],
      tasks: [
        { id: 'tsk-' + Date.now(), title: 'Draft project architecture and scope document', status: 'In Progress', assignee: currentUser.fullName, priority: 'High' },
        { id: 'tsk-' + (Date.now() + 1), title: 'Conduct team onboarding sprint kick-off', status: 'To-Do', assignee: 'Unassigned', priority: 'Medium' }
      ],
      activities: [
        { id: 'act-' + Date.now(), user: currentUser.fullName, action: 'created project workspace', target: newProject.title, timestamp: 'Just now' }
      ]
    };
    teams.unshift(newTeam);
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));

    return newProject;
  },

  // Applications
  getApplications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS) || '{"received":[],"sent":[]}');
  },

  applyToProject(applicationData) {
    const apps = this.getApplications();
    const currentUser = this.getCurrentUser();
    const project = this.getProjectById(applicationData.projectId);

    const newApp = {
      id: 'app-sent-' + Date.now(),
      projectId: applicationData.projectId,
      projectTitle: project ? project.title : 'Project',
      creatorName: project ? project.creator.name : 'Lead',
      college: project ? project.creator.college : 'University',
      appliedRole: applicationData.role,
      message: applicationData.message,
      status: 'PENDING',
      appliedAt: new Date().toISOString()
    };

    apps.sent.unshift(newApp);

    // Also record in received for the creator
    const newReceived = {
      id: 'app-rec-' + Date.now(),
      projectId: applicationData.projectId,
      projectTitle: project ? project.title : 'Project',
      applicant: {
        id: currentUser.id,
        name: currentUser.fullName,
        avatar: currentUser.avatar,
        college: currentUser.collegeName,
        branch: currentUser.branch + ' (' + currentUser.academicYear + ')',
        skills: currentUser.technicalSkills
      },
      appliedRole: applicationData.role,
      message: applicationData.message,
      status: 'PENDING',
      appliedAt: new Date().toISOString()
    };
    apps.received.unshift(newReceived);

    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));

    // Create a notification for the application
    this.addNotification({
      type: 'APPLICATION_SENT',
      title: 'Application Submitted',
      message: `Your application for "${applicationData.role}" on ${project?.title || 'Project'} was submitted.`,
      link: '/applications'
    });

    return newApp;
  },

  updateApplicationStatus(applicationId, newStatus) {
    const apps = this.getApplications();
    const recIndex = apps.received.findIndex((a) => a.id === applicationId);
    if (recIndex !== -1) {
      apps.received[recIndex].status = newStatus;
      const applicantName = apps.received[recIndex].applicant.name;
      const projectTitle = apps.received[recIndex].projectTitle;
      const role = apps.received[recIndex].appliedRole;
      const projectId = apps.received[recIndex].projectId;

      // If accepted, add applicant to the project's team!
      if (newStatus === 'ACCEPTED') {
        const teams = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMS) || '[]');
        const team = teams.find((t) => t.projectId === projectId);
        if (team) {
          const applicant = apps.received[recIndex].applicant;
          const alreadyInTeam = team.members.some((m) => m.id === applicant.id);
          if (!alreadyInTeam) {
            team.members.push({
              id: applicant.id,
              name: applicant.name,
              role: role,
              college: applicant.college,
              avatar: applicant.avatar,
              joinedDate: 'Today'
            });
            team.activities.unshift({
              id: 'act-' + Date.now(),
              user: applicant.name,
              action: `joined the team as ${role}`,
              target: team.projectName,
              timestamp: 'Just now'
            });
            localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
          }
        }
      }

      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));

      this.addNotification({
        type: newStatus === 'ACCEPTED' ? 'APPLICATION_ACCEPTED' : 'APPLICATION_REJECTED',
        title: `Application ${newStatus === 'ACCEPTED' ? 'Accepted' : 'Updated'}`,
        message: `${applicantName}'s application for ${role} on ${projectTitle} was marked as ${newStatus.toLowerCase()}.`,
        link: '/applications'
      });

      return apps.received[recIndex];
    }
    throw new Error('Application not found');
  },

  // Teams
  getTeams() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMS) || '[]');
  },

  getTeamById(id) {
    const teams = this.getTeams();
    return teams.find((t) => t.id === id) || null;
  },

  addTaskToTeam(teamId, taskData) {
    const teams = this.getTeams();
    const team = teams.find((t) => t.id === teamId);
    if (!team) throw new Error('Team not found');

    const newTask = {
      id: 'tsk-' + Date.now(),
      title: taskData.title,
      status: taskData.status || 'To-Do',
      assignee: taskData.assignee || 'Unassigned',
      priority: taskData.priority || 'Medium'
    };

    team.tasks.push(newTask);
    team.activities.unshift({
      id: 'act-' + Date.now(),
      user: taskData.assignee || 'Team Member',
      action: 'created task',
      target: newTask.title,
      timestamp: 'Just now'
    });

    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
    return newTask;
  },

  updateTaskStatus(teamId, taskId, newStatus) {
    const teams = this.getTeams();
    const team = teams.find((t) => t.id === teamId);
    if (!team) throw new Error('Team not found');

    const task = team.tasks.find((tk) => tk.id === taskId);
    if (!task) throw new Error('Task not found');

    task.status = newStatus;

    // Recalculate progress percentage
    const completedCount = team.tasks.filter((t) => t.status === 'Completed').length;
    team.progressPercentage = Math.round((completedCount / team.tasks.length) * 100);

    team.activities.unshift({
      id: 'act-' + Date.now(),
      user: task.assignee || 'Team Member',
      action: `moved task to ${newStatus}`,
      target: task.title,
      timestamp: 'Just now'
    });

    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
    return task;
  },

  // Notifications
  getNotifications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
  },

  addNotification(notif) {
    const list = this.getNotifications();
    const newNotif = {
      id: 'notif-' + Date.now(),
      type: notif.type || 'INFO',
      title: notif.title,
      message: notif.message,
      timestamp: 'Just now',
      read: false,
      link: notif.link || '/dashboard'
    };
    list.unshift(newNotif);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    return newNotif;
  },

  markNotificationRead(id) {
    const list = this.getNotifications();
    const item = list.find((n) => n.id === id);
    if (item) {
      item.read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    }
    return list;
  },

  markAllNotificationsRead() {
    const list = this.getNotifications().map((n) => ({ ...n, read: true }));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    return list;
  },

  // AI Idea Generator
  getAiIdeas(domain, technologies = [], difficulty = 'Intermediate') {
    // Generate personalized blueprints matching chosen inputs
    const matchingTemplate = aiIdeaTemplates.find(
      (t) => (!domain || domain === 'All' || t.domain.toLowerCase().includes(domain.toLowerCase()))
    ) || aiIdeaTemplates[0];

    const techString = technologies.length > 0 ? technologies.join(', ') : 'React, Node.js, AI/ML APIs';

    return [
      {
        id: 'ai-gen-' + Date.now(),
        domain: domain && domain !== 'All' ? domain : matchingTemplate.domain,
        difficulty: difficulty,
        title: matchingTemplate.title,
        problemStatement: matchingTemplate.problemStatement,
        solution: matchingTemplate.solution,
        suggestedFeatures: matchingTemplate.suggestedFeatures,
        technologies: technologies.length > 0 ? technologies : matchingTemplate.tech,
        architecture: matchingTemplate.architecture
      },
      {
        id: 'ai-gen-' + (Date.now() + 1),
        domain: domain && domain !== 'All' ? domain : 'Smart Campus & Student Productivity',
        difficulty: difficulty,
        title: `CogniCampus: Multi-Agent ${domain || 'Campus'} Workflow Automation Engine`,
        problemStatement: `Students and lab coordinators waste hours on disparate tools managing project milestones, compute cluster access, and club sponsorship outreaches without automated assistance.`,
        solution: `An autonomous multi-agent copilot built on ${techString} that delegates tasks, monitors repository commits for deadlocks, drafts technical documentation, and coordinates cross-domain teammates.`,
        suggestedFeatures: [
          'Intelligent automated standup bot with sentiment and blocker analytics',
          'Shared asset library with automatic version tracking and CDN delivery',
          'Cross-college hackathon team matchmaking based on vector embeddings',
          'One-click interactive sandbox deployment with instant URL previews'
        ],
        technologies: technologies.length > 0 ? technologies : ['React', 'Python', 'FastAPI', 'Tailwind CSS'],
        architecture: `React Frontend Client -> Spring Boot / FastAPI Gateway -> Vector DB (Pinecone/Milvus) -> Agentic Orchestration`
      }
    ];
  }
};
