import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  query,
  where,
  serverTimestamp,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const DEMO_STUDENTS = [
  {
    uid: "demo-cs-aarav",
    email: "aarav.demo@unilink.local",
    name: "Aarav Shah",
    studentId: "D-CS-201",
    major: "Computer Science",
    year: "3rd Year",
    bio: "Full-stack builder focused on AI products, backend systems, and fast MVP execution. Usually strongest where product ideas need technical structure and shipping discipline.",
    skills: ["React", "Node.js", "Firebase", "Python", "AI", "System Design"],
    github: "https://github.com/aarav-demo",
    linkedin: "https://linkedin.com/in/aarav-demo",
    portfolio: "https://aarav-demo.dev",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-business-maya",
    email: "maya.demo@unilink.local",
    name: "Maya Chen",
    studentId: "D-BUS-118",
    major: "Business Administration",
    year: "4th Year",
    bio: "Startup-minded operator interested in go-to-market planning, user validation, and partnerships. Strong at turning rough concepts into clear business cases and launch plans.",
    skills: ["Market Research", "Pitching", "Growth Strategy", "User Interviews", "Operations"],
    github: "",
    linkedin: "https://linkedin.com/in/maya-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-psychology-zoe",
    email: "zoe.demo@unilink.local",
    name: "Zoe Martinez",
    studentId: "D-PSY-332",
    major: "Psychology",
    year: "2nd Year",
    bio: "Interested in behavior, motivation, and user research for digital products. Best fit on projects that need survey design, usability testing, or human-centered insight.",
    skills: ["User Research", "Survey Design", "Behavioral Analysis", "Interviewing", "UX Testing"],
    github: "",
    linkedin: "https://linkedin.com/in/zoe-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-design-leila",
    email: "leila.demo@unilink.local",
    name: "Leila Noor",
    studentId: "D-DES-087",
    major: "Interaction Design",
    year: "3rd Year",
    bio: "Designs product flows, interfaces, and brand systems for early-stage teams. Most helpful where concepts need cleaner UX and more polished presentation.",
    skills: ["Figma", "UX Design", "Wireframing", "Design Systems", "Branding"],
    github: "",
    linkedin: "https://linkedin.com/in/leila-demo",
    portfolio: "https://leila-demo.design",
    instagram: "https://instagram.com/leila_demo",
    isDemo: true
  },
  {
    uid: "demo-data-ibrahim",
    email: "ibrahim.demo@unilink.local",
    name: "Ibrahim Khan",
    studentId: "D-DAT-451",
    major: "Data Science",
    year: "4th Year",
    bio: "Works on analytics, ML experiments, and data-backed product decisions. Useful when a project needs dashboards, prediction models, or experiment design.",
    skills: ["Machine Learning", "Python", "Data Analysis", "Pandas", "Visualization"],
    github: "https://github.com/ibrahim-demo",
    linkedin: "https://linkedin.com/in/ibrahim-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-engineering-rina",
    email: "rina.demo@unilink.local",
    name: "Rina Patel",
    studentId: "D-ENG-274",
    major: "Mechanical Engineering",
    year: "3rd Year",
    bio: "Prototype-focused engineer who works on CAD, embedded systems integration, and rapid hardware iteration for campus innovation projects.",
    skills: ["CAD", "SolidWorks", "Arduino", "Prototyping", "Mechanical Design"],
    github: "https://github.com/rina-demo",
    linkedin: "https://linkedin.com/in/rina-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-biology-noah",
    email: "noah.demo@unilink.local",
    name: "Noah Almeida",
    studentId: "D-BIO-142",
    major: "Biology",
    year: "2nd Year",
    bio: "Interested in health innovation, lab-backed validation, and translating biological insights into practical student-led solutions.",
    skills: ["Experimental Design", "Data Collection", "Literature Review", "Lab Methods", "Scientific Writing"],
    github: "",
    linkedin: "https://linkedin.com/in/noah-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-finance-kavya",
    email: "kavya.demo@unilink.local",
    name: "Kavya Menon",
    studentId: "D-FIN-365",
    major: "Finance",
    year: "4th Year",
    bio: "Supports startup and research teams with financial modeling, budgeting, and investment-ready storytelling for competitions and grants.",
    skills: ["Financial Modeling", "Valuation", "Budget Planning", "Excel", "Risk Analysis"],
    github: "",
    linkedin: "https://linkedin.com/in/kavya-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-marketing-owen",
    email: "owen.demo@unilink.local",
    name: "Owen Rivera",
    studentId: "D-MKT-509",
    major: "Marketing",
    year: "3rd Year",
    bio: "Growth-minded marketer who helps student teams test messaging, run campaign experiments, and improve adoption through content and social strategy.",
    skills: ["Content Strategy", "Campaign Planning", "Social Media", "Copywriting", "A/B Testing"],
    github: "",
    linkedin: "https://linkedin.com/in/owen-demo",
    portfolio: "https://owen-demo.marketing",
    instagram: "https://instagram.com/owen_demo",
    isDemo: true
  },
  {
    uid: "demo-law-sana",
    email: "sana.demo@unilink.local",
    name: "Sana Qureshi",
    studentId: "D-LAW-214",
    major: "Law",
    year: "4th Year",
    bio: "Works on policy interpretation, compliance thinking, and legal-risk framing for student startups and social-impact initiatives.",
    skills: ["Policy Analysis", "Compliance", "Contract Basics", "Regulatory Research", "Ethics"],
    github: "",
    linkedin: "https://linkedin.com/in/sana-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-environment-ethan",
    email: "ethan.demo@unilink.local",
    name: "Ethan Brooks",
    studentId: "D-ENV-339",
    major: "Environmental Science",
    year: "3rd Year",
    bio: "Focused on climate-tech pilots, sustainability metrics, and turning environmental data into practical campus interventions.",
    skills: ["Sustainability Audits", "Field Research", "GIS Basics", "Impact Measurement", "Data Reporting"],
    github: "",
    linkedin: "https://linkedin.com/in/ethan-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-electrical-anika",
    email: "anika.demo@unilink.local",
    name: "Anika Rao",
    studentId: "D-EEE-421",
    major: "Electrical Engineering",
    year: "4th Year",
    bio: "Builds sensor networks, PCB prototypes, and IoT systems for applied innovation projects and rapid hardware experiments.",
    skills: ["Embedded C", "PCB Design", "IoT", "Circuit Analysis", "Sensors"],
    github: "https://github.com/anika-demo",
    linkedin: "https://linkedin.com/in/anika-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  },
  {
    uid: "demo-nursing-hannah",
    email: "hannah.demo@unilink.local",
    name: "Hannah Lee",
    studentId: "D-NUR-188",
    major: "Nursing",
    year: "3rd Year",
    bio: "Interested in patient-centered health workflows, clinical communication, and digital tools that reduce care friction.",
    skills: ["Clinical Workflow", "Patient Education", "Care Coordination", "Health Documentation", "Empathy Mapping"],
    github: "",
    linkedin: "https://linkedin.com/in/hannah-demo",
    portfolio: "",
    instagram: "",
    isDemo: true
  }
];

const DEMO_PROJECTS = [
  {
    id: "demo-project-cs",
    ownerUid: "demo-cs-aarav",
    ownerId: "D-CS-201",
    ownerName: "Aarav Shah",
    title: "Campus AI Study Planner",
    description: "An adaptive planner that helps students organize deadlines, revision cycles, and team milestones using lightweight AI recommendations.",
    type: "Startup",
    stage: "Building MVP",
    skillsRequired: ["React", "AI", "Firebase"],
    collaborationMode: "Hybrid",
    timeCommitment: "Moderate",
    isDemo: true
  },
  {
    id: "demo-project-business",
    ownerUid: "demo-business-maya",
    ownerId: "D-BUS-118",
    ownerName: "Maya Chen",
    title: "Student Founder Validation Lab",
    description: "A structured validation program for testing startup assumptions through interviews, surveys, and pilot landing pages.",
    type: "Startup",
    stage: "Planning",
    skillsRequired: ["Market Research", "Pitching", "Growth Strategy"],
    collaborationMode: "Remote",
    timeCommitment: "Low",
    isDemo: true
  },
  {
    id: "demo-project-psych",
    ownerUid: "demo-psychology-zoe",
    ownerId: "D-PSY-332",
    ownerName: "Zoe Martinez",
    title: "Wellbeing Habit Research",
    description: "A student-led research study exploring digital habit formation, accountability loops, and stress-reduction behaviors on campus.",
    type: "Research",
    stage: "Testing",
    skillsRequired: ["User Research", "Survey Design", "Behavioral Analysis"],
    collaborationMode: "In Person",
    timeCommitment: "Moderate",
    isDemo: true
  },
  {
    id: "demo-project-engineering",
    ownerUid: "demo-engineering-rina",
    ownerId: "D-ENG-274",
    ownerName: "Rina Patel",
    title: "Low-Cost Smart Mobility Prototype",
    description: "A mechanical and embedded prototype to improve accessible campus mobility with sensor-assisted feedback and modular hardware design.",
    type: "Hackathon",
    stage: "Building MVP",
    skillsRequired: ["CAD", "Arduino", "Prototyping"],
    collaborationMode: "In Person",
    timeCommitment: "High",
    isDemo: true
  },
  {
    id: "demo-project-biology",
    ownerUid: "demo-biology-noah",
    ownerId: "D-BIO-142",
    ownerName: "Noah Almeida",
    title: "Student Sleep and Focus Study",
    description: "A campus research project investigating sleep quality patterns and their relationship with concentration, stress, and academic productivity.",
    type: "Research",
    stage: "Testing",
    skillsRequired: ["Experimental Design", "Data Collection", "Scientific Writing"],
    collaborationMode: "Hybrid",
    timeCommitment: "Moderate",
    isDemo: true
  },
  {
    id: "demo-project-finance",
    ownerUid: "demo-finance-kavya",
    ownerId: "D-FIN-365",
    ownerName: "Kavya Menon",
    title: "Startup Budget Intelligence Toolkit",
    description: "A practical toolkit for student founders to model burn rate, runway scenarios, and funding strategies before launching early pilots.",
    type: "Startup",
    stage: "Planning",
    skillsRequired: ["Financial Modeling", "Budget Planning", "Risk Analysis"],
    collaborationMode: "Remote",
    timeCommitment: "Low",
    isDemo: true
  },
  {
    id: "demo-project-marketing",
    ownerUid: "demo-marketing-owen",
    ownerId: "D-MKT-509",
    ownerName: "Owen Rivera",
    title: "Campus Product Launch Sprint",
    description: "A structured launch sprint to test student product messaging, channels, and conversion tactics through fast campaign experiments.",
    type: "Startup",
    stage: "Scaling",
    skillsRequired: ["Content Strategy", "Campaign Planning", "A/B Testing"],
    collaborationMode: "Hybrid",
    timeCommitment: "Moderate",
    isDemo: true
  },
  {
    id: "demo-project-law",
    ownerUid: "demo-law-sana",
    ownerId: "D-LAW-214",
    ownerName: "Sana Qureshi",
    title: "Student Startup Compliance Playbook",
    description: "A practical guide for student founders covering legal setup basics, data/privacy checkpoints, and early compliance workflows.",
    type: "Academic Project",
    stage: "Planning",
    skillsRequired: ["Policy Analysis", "Compliance", "Regulatory Research"],
    collaborationMode: "Remote",
    timeCommitment: "Low",
    isDemo: true
  },
  {
    id: "demo-project-environment",
    ownerUid: "demo-environment-ethan",
    ownerId: "D-ENV-339",
    ownerName: "Ethan Brooks",
    title: "Campus Carbon Tracking Pilot",
    description: "A data-driven pilot to estimate and visualize carbon hotspots across daily campus operations and student activities.",
    type: "Research",
    stage: "Building MVP",
    skillsRequired: ["Impact Measurement", "Data Reporting", "Field Research"],
    collaborationMode: "Hybrid",
    timeCommitment: "Moderate",
    isDemo: true
  },
  {
    id: "demo-project-electrical",
    ownerUid: "demo-electrical-anika",
    ownerId: "D-EEE-421",
    ownerName: "Anika Rao",
    title: "Smart Energy Monitor Nodes",
    description: "Low-cost IoT nodes for tracking room-level power usage and generating actionable recommendations for efficiency.",
    type: "Hackathon",
    stage: "Testing",
    skillsRequired: ["IoT", "PCB Design", "Sensors"],
    collaborationMode: "In Person",
    timeCommitment: "High",
    isDemo: true
  },
  {
    id: "demo-project-nursing",
    ownerUid: "demo-nursing-hannah",
    ownerId: "D-NUR-188",
    ownerName: "Hannah Lee",
    title: "Care Handoff Communication Toolkit",
    description: "A student-built toolkit to improve shift handoff clarity with structured templates and quick communication prompts.",
    type: "Academic Project",
    stage: "Testing",
    skillsRequired: ["Clinical Workflow", "Patient Education", "Care Coordination"],
    collaborationMode: "In Person",
    timeCommitment: "Moderate",
    isDemo: true
  }
];

/* ---------------- APP STATE ---------------- */

const AppState = {
  students: [],
  projects: [],
  notifications: [],
  invites: [],
  currentUser: null,
  filteredStudents: [],
  selectedStudent: null,
  unreadNotificationCount: 0,
  unsubscribers: [],
  editProjectId: null,
  editProfileSkillsDraft: [],
  projectSkillsDraft: []
};

/* ---------------- ELEMENTS ---------------- */

const els = {
  navButtons: document.querySelectorAll(".nav-btn"),

  appViews: {
    findCollaborations: document.getElementById("find-collaborations-view"),
    myProjects: document.getElementById("my-projects-view"),
    profile: document.getElementById("profile-view"),
  },

  studentSearchInput: document.getElementById("studentSearchInput"),
  studentGrid: document.getElementById("studentGrid"),
  resultsCountText: document.getElementById("resultsCountText"),
  recommendedRow: document.getElementById("recommendedRow"),

  totalStudentsStat: document.getElementById("totalStudentsStat"),
  totalProjectsStat: document.getElementById("totalProjectsStat"),
  totalSkillsStat: document.getElementById("totalSkillsStat"),

  projectList: document.getElementById("projectList"),

  profileName: document.getElementById("profileName"),
  profileProgram: document.getElementById("profileProgram"),
  profileStudentId: document.getElementById("profileStudentId"),
  profileBio: document.getElementById("profileBio"),
  profileAvatarLarge: document.getElementById("profileAvatarLarge"),
  profileSkillsWrap: document.getElementById("profileSkillsWrap"),
  profileProjectsWrap: document.getElementById("profileProjectsWrap"),

  profileSettingsBtn: document.getElementById("profileSettingsBtn"),
  profileSettingsMenu: document.getElementById("profileSettingsMenu"),

  profileLinkedinLink: document.getElementById("profileLinkedinLink"),
  profileGithubLink: document.getElementById("profileGithubLink"),
  profilePortfolioLink: document.getElementById("profilePortfolioLink"),
  profileInstagramLink: document.getElementById("profileInstagramLink"),

  notificationsPanel: document.getElementById("notificationsPanel"),
  notificationsList: document.getElementById("notificationsList"),
  notificationsBackdrop: document.getElementById("notificationsBackdrop"),
  notificationToggle: document.getElementById("notificationToggle"),
  notificationCount: document.getElementById("notificationCount"),
  closeNotifications: document.getElementById("closeNotifications"),
  topbarLogoutBtn: document.getElementById("topbarLogoutBtn"),

  createProjectModal: document.getElementById("createProjectModal"),
  openCreateProjectModal: document.getElementById("openCreateProjectModal"),
  createProjectForm: document.getElementById("createProjectForm"),
  projectTitle: document.getElementById("projectTitle"),
  projectDescription: document.getElementById("projectDescription"),
  projectType: document.getElementById("projectType"),
  projectStage: document.getElementById("projectStage"),
  projectSkills: document.getElementById("projectSkills"),
  projectMode: document.getElementById("projectMode"),
  projectCommitment: document.getElementById("projectCommitment"),

  profileModal: document.getElementById("profileModal"),
  modalProfileAvatar: document.getElementById("modalProfileAvatar"),
  modalProfileName: document.getElementById("modalProfileName"),
  modalProfileProgram: document.getElementById("modalProfileProgram"),
  modalProfileBio: document.getElementById("modalProfileBio"),
  modalProfileSkills: document.getElementById("modalProfileSkills"),
  modalProfileProjects: document.getElementById("modalProfileProjects"),
  modalProfileLinks: document.getElementById("modalProfileLinks"),
  modalInviteBtn: document.getElementById("modalInviteBtn")
};

document.addEventListener("DOMContentLoaded", initApp);

/* ---------------- INIT ---------------- */

function initApp() {
  injectAuthUI();
  injectEditProfileUI();
  enhanceProjectSkillsInput();
  bindEvents();

  onAuthStateChanged(auth, async (user) => {
    try {
      cleanupRealtimeListeners();

      if (!user) {
        clearStudentSearchInput();
        AppState.currentUser = null;
        AppState.students = [];
        AppState.projects = [];
        AppState.notifications = [];
        AppState.invites = [];
        AppState.filteredStudents = [];
        AppState.selectedStudent = null;
        AppState.editProjectId = null;
        AppState.editProfileSkillsDraft = [];
        AppState.projectSkillsDraft = [];
        els.topbarLogoutBtn?.classList.add("hidden");
        renderAll();
        showAuthOverlay();
        return;
      }

      hideAuthOverlay();
      els.topbarLogoutBtn?.classList.remove("hidden");
      await initializeUser(user);
      clearStudentSearchInput();
      startRealtimeListeners();
      switchView("find-collaborations");
    } catch (error) {
      console.error("Auth init failed:", error);
      showAuthError("Something went wrong while loading your account.");
      showAuthOverlay();
    }
  });
}

/* ---------------- EVENTS ---------------- */

function bindEvents() {
  els.navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      switchView(button.dataset.view);
    });
  });

  els.studentSearchInput?.addEventListener("input", handleStudentSearch);

  document.getElementById("authLoginBtn")?.addEventListener("click", handleLogin);
  document.getElementById("authSignupBtn")?.addEventListener("click", handleSignup);
  document.getElementById("authLogoutBtn")?.addEventListener("click", handleLogout);
  els.topbarLogoutBtn?.addEventListener("click", handleLogout);

  els.profileSettingsBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleProfileSettingsMenu();
  });

  els.openCreateProjectModal?.addEventListener("click", () => {
    openCreateProjectForNew();
  });

  els.createProjectForm?.addEventListener("submit", handleCreateOrUpdateProject);

  els.notificationToggle?.addEventListener("click", toggleNotificationsPanel);
  els.closeNotifications?.addEventListener("click", closeNotificationsPanel);
  els.notificationsBackdrop?.addEventListener("click", closeNotificationsPanel);

  els.modalInviteBtn?.addEventListener("click", async () => {
    if (!AppState.selectedStudent) return;
    await sendCollaborationInvite(AppState.selectedStudent);
  });

  document.addEventListener("click", async (event) => {
    const clickedInsideMenu = event.target.closest("#profileSettingsMenu");
    const clickedSettingsBtn = event.target.closest("#profileSettingsBtn");

    if (!clickedInsideMenu && !clickedSettingsBtn) {
      closeProfileSettingsMenu();
    }

    const closeTarget = event.target.closest("[data-close-modal]");
    if (closeTarget) {
      closeModal(closeTarget.getAttribute("data-close-modal"));
      return;
    }

    const studentCardBtn = event.target.closest("[data-student-uid]");
    if (studentCardBtn) {
      const uid = studentCardBtn.getAttribute("data-student-uid");
      const student = AppState.students.find((s) => s.uid === uid);
      if (student) openStudentProfile(student);
      return;
    }

    const inviteBtn = event.target.closest("[data-invite-uid]");
    if (inviteBtn) {
      const uid = inviteBtn.getAttribute("data-invite-uid");
      const student = AppState.students.find((s) => s.uid === uid);
      if (student) await sendCollaborationInvite(student);
      return;
    }

    const markReadBtn = event.target.closest("[data-notification-id]");
    if (markReadBtn) {
      const id = markReadBtn.getAttribute("data-notification-id");
      await markNotificationRead(id);
      return;
    }

    const editProjectBtn = event.target.closest("[data-edit-project-id]");
    if (editProjectBtn) {
      const id = editProjectBtn.getAttribute("data-edit-project-id");
      const project = AppState.projects.find((p) => p.id === id);
      if (project) openCreateProjectForEdit(project);
      return;
    }

    const removeProfileSkillBtn = event.target.closest("[data-remove-profile-skill]");
    if (removeProfileSkillBtn) {
      const index = Number(removeProfileSkillBtn.getAttribute("data-remove-profile-skill"));
      if (!Number.isNaN(index)) {
        AppState.editProfileSkillsDraft.splice(index, 1);
        renderEditProfileSkillChips();
      }
      return;
    }

    const removeProjectSkillBtn = event.target.closest("[data-remove-project-skill]");
    if (removeProjectSkillBtn) {
      const index = Number(removeProjectSkillBtn.getAttribute("data-remove-project-skill"));
      if (!Number.isNaN(index)) {
        AppState.projectSkillsDraft.splice(index, 1);
        renderProjectSkillChips();
      }
    }
  });

  document.getElementById("editProfileBtn")?.addEventListener("click", () => {
    closeProfileSettingsMenu();
    populateEditProfileForm();
    openModal("editProfileModal");
  });

  document.getElementById("editProfileForm")?.addEventListener("submit", handleSaveProfile);

  document.getElementById("editSkillsInput")?.addEventListener("keydown", handleEditProfileSkillsKeydown);
  document.getElementById("projectSkills")?.addEventListener("keydown", handleProjectSkillsKeydown);
}

/* ---------------- AUTH UI ---------------- */

function injectAuthUI() {
  if (document.getElementById("authOverlay")) return;

  const overlay = document.createElement("div");
  overlay.id = "authOverlay";
  overlay.innerHTML = `
    <div id="authCard" style="
      width:min(420px, 92vw);
      background:#111827;
      color:#f9fafb;
      border:1px solid rgba(255,255,255,0.08);
      border-radius:20px;
      padding:28px;
      box-shadow:0 20px 60px rgba(0,0,0,0.35);
      font-family:inherit;
    ">
      <div style="margin-bottom:20px;">
        <div style="font-size:12px; letter-spacing:0.14em; text-transform:uppercase; color:#93c5fd; margin-bottom:8px;">
          UniLink Campus
        </div>
        <h2 style="margin:0 0 8px; font-size:28px; line-height:1.1;">Welcome</h2>
        <p style="margin:0; color:#cbd5e1; line-height:1.6;">
          Log in or create an account to access the collaboration platform.
        </p>
      </div>

      <div style="display:grid; gap:14px;">
        <label style="display:grid; gap:8px;">
          <span style="font-size:14px; color:#e5e7eb;">Email</span>
          <input
            id="authEmail"
            name="email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            style="
              width:100%;
              box-sizing:border-box;
              padding:14px 16px;
              border-radius:12px;
              border:1px solid rgba(255,255,255,0.12);
              background:#0f172a;
              color:#fff;
              outline:none;
              font:inherit;
            "
          />
        </label>

        <label style="display:grid; gap:8px;">
          <span style="font-size:14px; color:#e5e7eb;">Password</span>
          <input
            id="authPassword"
            name="password"
            type="password"
            autocomplete="current-password"
            placeholder="At least 6 characters"
            style="
              width:100%;
              box-sizing:border-box;
              padding:14px 16px;
              border-radius:12px;
              border:1px solid rgba(255,255,255,0.12);
              background:#0f172a;
              color:#fff;
              outline:none;
              font:inherit;
            "
          />
        </label>

        <p id="authError" style="
          margin:0;
          min-height:20px;
          color:#fca5a5;
          font-size:14px;
        "></p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <button
            id="authLoginBtn"
            type="button"
            style="
              padding:14px 16px;
              border:none;
              border-radius:12px;
              background:#2563eb;
              color:#fff;
              font:inherit;
              font-weight:600;
              cursor:pointer;
            "
          >
            Log In
          </button>

          <button
            id="authSignupBtn"
            type="button"
            style="
              padding:14px 16px;
              border:1px solid rgba(255,255,255,0.14);
              border-radius:12px;
              background:#1f2937;
              color:#fff;
              font:inherit;
              font-weight:600;
              cursor:pointer;
            "
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  `;

  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(2, 6, 23, 0.72)",
    backdropFilter: "blur(8px)",
    zIndex: "9999"
  });

  document.body.appendChild(overlay);
}

function showAuthOverlay() {
  const overlay = document.getElementById("authOverlay");
  if (overlay) overlay.style.display = "flex";
  closeProfileSettingsMenu();
}

function hideAuthOverlay() {
  const overlay = document.getElementById("authOverlay");
  clearAuthError();
  if (overlay) overlay.style.display = "none";
}

function getAuthFormValues() {
  return {
    email: document.getElementById("authEmail")?.value.trim() || "",
    password: document.getElementById("authPassword")?.value || ""
  };
}

function showAuthError(message) {
  const errorEl = document.getElementById("authError");
  if (errorEl) errorEl.textContent = message;
}

function clearAuthError() {
  const errorEl = document.getElementById("authError");
  if (errorEl) errorEl.textContent = "";
}

function setAuthButtonsDisabled(disabled) {
  const loginBtn = document.getElementById("authLoginBtn");
  const signupBtn = document.getElementById("authSignupBtn");

  if (loginBtn) {
    loginBtn.disabled = disabled;
    loginBtn.textContent = disabled ? "Please wait..." : "Log In";
  }

  if (signupBtn) {
    signupBtn.disabled = disabled;
    signupBtn.textContent = disabled ? "Please wait..." : "Create Account";
  }
}

async function handleLogin() {
  const { email, password } = getAuthFormValues();
  clearAuthError();

  if (!email || !password) {
    showAuthError("Please enter both email and password.");
    return;
  }

  try {
    setAuthButtonsDisabled(true);
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Login error:", error);
    showAuthError(getReadableAuthError(error));
  } finally {
    setAuthButtonsDisabled(false);
  }
}

async function handleSignup() {
  const { email, password } = getAuthFormValues();
  clearAuthError();

  if (!email || !password) {
    showAuthError("Please enter both email and password.");
    return;
  }

  try {
    setAuthButtonsDisabled(true);
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    const defaultName = getNameFromEmail(email);
    const studentId = "S" + Date.now();

    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      email,
      name: defaultName,
      studentId,
      major: "",
      year: "",
      bio: "",
      skills: [],
      github: "",
      linkedin: "",
      portfolio: "",
      instagram: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    console.error("Signup error:", error);
    showAuthError(getReadableAuthError(error));
  } finally {
    setAuthButtonsDisabled(false);
  }
}

async function handleLogout() {
  try {
    closeProfileSettingsMenu();
    cleanupRealtimeListeners();
    await signOut(auth);

    AppState.currentUser = null;
    AppState.students = [];
    AppState.projects = [];
    AppState.notifications = [];
    AppState.invites = [];
    AppState.filteredStudents = [];
    AppState.selectedStudent = null;
    AppState.editProjectId = null;
    AppState.editProfileSkillsDraft = [];
    AppState.projectSkillsDraft = [];

    renderAll();
    showAuthOverlay();
  } catch (error) {
    console.error("Logout failed:", error);
    alert("Failed to log out.");
  }
}

function getReadableAuthError(error) {
  switch (error?.code) {
    case "auth/invalid-email":
      return "That email format is invalid.";
    case "auth/missing-password":
      return "Please enter a password.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/email-already-in-use":
      return "That email is already in use. Try logging in instead.";
    case "auth/invalid-credential":
      return "Wrong email or password.";
    case "auth/user-not-found":
      return "No account found for that email.";
    case "auth/wrong-password":
      return "Wrong email or password.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in is not enabled in Firebase Authentication.";
    default:
      return error?.message || "Authentication failed.";
  }
}

/* ---------------- USER INIT ---------------- */

async function initializeUser(firebaseUser) {
  const userRef = doc(db, "users", firebaseUser.uid);
  const snap = await getDoc(userRef);

  let userData;

  if (!snap.exists()) {
    userData = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || "",
      name: getNameFromEmail(firebaseUser.email || ""),
      studentId: "S" + Date.now(),
      major: "",
      year: "",
      bio: "",
      skills: [],
      github: "",
      linkedin: "",
      portfolio: "",
      instagram: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    await setDoc(userRef, userData, { merge: true });

    AppState.currentUser = {
      ...userData,
      email: firebaseUser.email || ""
    };
  } else {
    AppState.currentUser = {
      ...snap.data(),
      uid: firebaseUser.uid,
      email: firebaseUser.email || snap.data().email || "",
      instagram: snap.data().instagram || ""
    };
  }
}

/* ---------------- REALTIME ---------------- */

function startRealtimeListeners() {
  if (!AppState.currentUser?.uid) return;

  const usersUnsub = onSnapshot(collection(db, "users"), (snap) => {
    const realtimeStudents = snap.docs.map((d) => ({
      ...d.data(),
      uid: d.id
    }));

    AppState.students = mergeRecordsByKey(realtimeStudents, DEMO_STUDENTS, "uid");

    syncCurrentUserFromStudents();
    refreshDiscoverList();
    renderAll();
  });

  const projectsUnsub = onSnapshot(collection(db, "projects"), (snap) => {
    const realtimeProjects = snap.docs.map((d) => ({
      ...d.data(),
      id: d.id
    }));

    AppState.projects = mergeRecordsByKey(realtimeProjects, DEMO_PROJECTS, "id");

    renderStats();
    renderProjects();
    renderProfile();
    renderRecommended();
    renderStudentGrid();
    renderStudentModalIfOpen();
  });

  const notificationsQuery = query(
    collection(db, "notifications"),
    where("recipientUid", "==", AppState.currentUser.uid)
  );

  const notificationsUnsub = onSnapshot(notificationsQuery, (snap) => {
    AppState.notifications = snap.docs
      .map((d) => ({
        ...d.data(),
        id: d.id
      }))
      .sort((a, b) => timestampToMillis(b.createdAt) - timestampToMillis(a.createdAt));

    AppState.unreadNotificationCount = AppState.notifications.filter((n) => !n.read).length;
    renderNotifications();
    renderNotificationCount();
  });

  const invitesQuery = query(
    collection(db, "invites"),
    where("recipientUid", "==", AppState.currentUser.uid)
  );

  const invitesUnsub = onSnapshot(invitesQuery, (snap) => {
    AppState.invites = snap.docs.map((d) => ({
      ...d.data(),
      id: d.id
    }));
  });

  AppState.unsubscribers.push(usersUnsub, projectsUnsub, notificationsUnsub, invitesUnsub);
}

function cleanupRealtimeListeners() {
  AppState.unsubscribers.forEach((unsub) => {
    try {
      unsub();
    } catch (error) {
      console.warn("Failed to unsubscribe cleanly:", error);
    }
  });
  AppState.unsubscribers = [];
}

function syncCurrentUserFromStudents() {
  if (!AppState.currentUser?.uid) return;

  const fresh = AppState.students.find((s) => s.uid === AppState.currentUser.uid);
  if (fresh) {
    AppState.currentUser = {
      ...AppState.currentUser,
      ...fresh,
      instagram: fresh.instagram || ""
    };
  }
}

function refreshDiscoverList() {
  const q = (els.studentSearchInput?.value || "").trim().toLowerCase();

  if (!q) {
    AppState.filteredStudents = [];
    return;
  }

  const students = getDiscoverableStudents();
  AppState.filteredStudents = students.filter((s) => searchStudentMatch(s, q));
}

/* ---------------- NAV / MODALS ---------------- */

function switchView(viewKey) {
  const viewMap = {
    "find-collaborations": els.appViews.findCollaborations,
    "my-projects": els.appViews.myProjects,
    "profile": els.appViews.profile,
  };

  Object.values(viewMap).forEach((view) => view?.classList.remove("active"));
  viewMap[viewKey]?.classList.add("active");

  els.navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewKey);
  });

  closeProfileSettingsMenu();
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("open");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("open");
}

function toggleProfileSettingsMenu() {
  if (!els.profileSettingsMenu || !els.profileSettingsBtn) return;

  const isHidden = els.profileSettingsMenu.classList.contains("hidden");
  els.profileSettingsMenu.classList.toggle("hidden", !isHidden);
  els.profileSettingsBtn.setAttribute("aria-expanded", String(isHidden));
}

function closeProfileSettingsMenu() {
  if (!els.profileSettingsMenu || !els.profileSettingsBtn) return;
  els.profileSettingsMenu.classList.add("hidden");
  els.profileSettingsBtn.setAttribute("aria-expanded", "false");
}

function toggleNotificationsPanel() {
  const isOpen = els.notificationsPanel?.classList.contains("open");
  if (isOpen) {
    closeNotificationsPanel();
  } else {
    openNotificationsPanel();
  }
}

async function openNotificationsPanel() {
  els.notificationsPanel?.classList.add("open");
  els.notificationsBackdrop?.classList.add("open");
  els.notificationsPanel?.setAttribute("aria-hidden", "false");

  const unread = AppState.notifications.filter((n) => !n.read);
  await Promise.all(unread.map((n) => markNotificationRead(n.id, true)));
}

function closeNotificationsPanel() {
  els.notificationsPanel?.classList.remove("open");
  els.notificationsBackdrop?.classList.remove("open");
  els.notificationsPanel?.setAttribute("aria-hidden", "true");
}

/* ---------------- EDIT PROFILE UI ---------------- */

function injectEditProfileUI() {
  if (!document.getElementById("editProfileModal")) {
    const modal = document.createElement("div");
    modal.className = "modal-shell";
    modal.id = "editProfileModal";
    modal.innerHTML = `
      <div class="modal-backdrop" data-close-modal="editProfileModal"></div>
      <div class="modal-card modal-card-project">
        <button class="modal-close-btn" data-close-modal="editProfileModal" aria-label="Close edit profile">✕</button>

        <div class="modal-header-block">
          <span class="section-kicker">Edit Profile</span>
          <h2>Sharpen your collaborator profile</h2>
          <p>Press Enter to store each skill as its own chip.</p>
        </div>

        <form id="editProfileForm" class="project-form">
          <div class="form-grid">
            <label class="form-field">
              <span>Full Name</span>
              <input type="text" id="editName" required placeholder="Your full name" />
            </label>

            <label class="form-field">
              <span>Student ID</span>
              <input type="text" id="editStudentId" required placeholder="Ex: S12345678" />
            </label>

            <label class="form-field">
              <span>Program / Major</span>
              <input type="text" id="editMajor" placeholder="Ex: Computer Science" />
            </label>

            <label class="form-field">
              <span>Year</span>
              <input type="text" id="editYear" placeholder="Ex: 3rd Year" />
            </label>

            <label class="form-field full-span">
              <span>Bio</span>
              <textarea id="editBio" rows="5" placeholder="Tell people what you build, study, and want to collaborate on..."></textarea>
            </label>

            <div class="form-field full-span">
              <span>Skills</span>
              <input type="text" id="editSkillsInput" placeholder="Type a skill and press Enter" />
              <div id="editSkillsChips" class="tag-row" style="margin-top:12px;"></div>
            </div>

            <label class="form-field">
              <span>GitHub</span>
              <input type="url" id="editGithub" placeholder="https://github.com/username" />
            </label>

            <label class="form-field">
              <span>LinkedIn</span>
              <input type="url" id="editLinkedin" placeholder="https://linkedin.com/in/username" />
            </label>

            <label class="form-field">
              <span>Portfolio</span>
              <input type="url" id="editPortfolio" placeholder="https://yourportfolio.com" />
            </label>

            <label class="form-field">
              <span>Instagram</span>
              <input type="url" id="editInstagram" placeholder="https://instagram.com/username" />
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="secondary-btn" data-close-modal="editProfileModal">Cancel</button>
            <button type="submit" class="primary-btn">Save Profile</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
  }
}

function populateEditProfileForm() {
  const u = AppState.currentUser;
  if (!u) return;

  setInputValue("editName", u.name || "");
  setInputValue("editStudentId", u.studentId || "");
  setInputValue("editMajor", u.major || "");
  setInputValue("editYear", u.year || "");
  setInputValue("editBio", u.bio || "");
  setInputValue("editGithub", u.github || "");
  setInputValue("editLinkedin", u.linkedin || "");
  setInputValue("editPortfolio", u.portfolio || "");
  setInputValue("editInstagram", u.instagram || "");

  AppState.editProfileSkillsDraft = Array.isArray(u.skills) ? [...u.skills] : [];
  renderEditProfileSkillChips();

  const input = document.getElementById("editSkillsInput");
  if (input) input.value = "";
}

function handleEditProfileSkillsKeydown(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();

  const input = event.target;
  const value = String(input.value || "").trim();
  if (!value) return;

  if (!hasSkill(AppState.editProfileSkillsDraft, value)) {
    AppState.editProfileSkillsDraft.push(value);
    renderEditProfileSkillChips();
  }

  input.value = "";
}

function renderEditProfileSkillChips() {
  const wrap = document.getElementById("editSkillsChips");
  if (!wrap) return;

  if (!AppState.editProfileSkillsDraft.length) {
    wrap.innerHTML = `<span class="tag">No skills added yet</span>`;
    return;
  }

  wrap.innerHTML = AppState.editProfileSkillsDraft.map((skill, index) => `
    <span class="tag" style="display:inline-flex; align-items:center; gap:8px;">
      ${escapeHtml(skill)}
      <button
        type="button"
        data-remove-profile-skill="${index}"
        style="border:none; background:transparent; cursor:pointer; font:inherit; padding:0; line-height:1;"
        aria-label="Remove ${escapeAttribute(skill)}"
      >×</button>
    </span>
  `).join("");
}

async function handleSaveProfile(event) {
  event.preventDefault();

  if (!AppState.currentUser?.uid) return;

  const payload = {
    name: getInputValue("editName"),
    studentId: getInputValue("editStudentId"),
    major: getInputValue("editMajor"),
    year: getInputValue("editYear"),
    bio: getInputValue("editBio"),
    skills: [...AppState.editProfileSkillsDraft],
    github: getInputValue("editGithub"),
    linkedin: getInputValue("editLinkedin"),
    portfolio: getInputValue("editPortfolio"),
    instagram: getInputValue("editInstagram"),
    updatedAt: serverTimestamp()
  };

  try {
    await updateDoc(doc(db, "users", AppState.currentUser.uid), payload);
    closeModal("editProfileModal");

    await addDoc(collection(db, "notifications"), {
      recipientUid: AppState.currentUser.uid,
      type: "profile_updated",
      title: "Profile updated",
      message: "Your profile changes were saved successfully.",
      read: false,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Failed to save profile:", error);
    alert("Failed to save your profile.");
  }
}

/* ---------------- PROJECT MODAL ENHANCEMENT ---------------- */

function enhanceProjectSkillsInput() {
  if (!els.projectSkills) return;

  const label = els.projectSkills.closest(".form-field");
  if (!label) return;

  if (!document.getElementById("projectSkillsChips")) {
    const chipsWrap = document.createElement("div");
    chipsWrap.id = "projectSkillsChips";
    chipsWrap.className = "tag-row";
    chipsWrap.style.marginTop = "12px";
    label.appendChild(chipsWrap);
  }
}

function handleProjectSkillsKeydown(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();

  const input = event.target;
  const value = String(input.value || "").trim();
  if (!value) return;

  if (!hasSkill(AppState.projectSkillsDraft, value)) {
    AppState.projectSkillsDraft.push(value);
    renderProjectSkillChips();
  }

  input.value = "";
}

function renderProjectSkillChips() {
  const wrap = document.getElementById("projectSkillsChips");
  if (!wrap) return;

  if (!AppState.projectSkillsDraft.length) {
    wrap.innerHTML = `<span class="tag">No skills added yet</span>`;
    return;
  }

  wrap.innerHTML = AppState.projectSkillsDraft.map((skill, index) => `
    <span class="tag" style="display:inline-flex; align-items:center; gap:8px;">
      ${escapeHtml(skill)}
      <button
        type="button"
        data-remove-project-skill="${index}"
        style="border:none; background:transparent; cursor:pointer; font:inherit; padding:0; line-height:1;"
        aria-label="Remove ${escapeAttribute(skill)}"
      >×</button>
    </span>
  `).join("");
}

function openCreateProjectForNew() {
  AppState.editProjectId = null;
  AppState.projectSkillsDraft = [];

  setProjectModalHeading(
    "Create Project",
    "Turn your idea into a collaboration magnet",
    "Press Enter to store each required skill as its own chip."
  );
  setProjectSubmitButtonText("Create Project");

  els.createProjectForm?.reset();
  if (els.projectSkills) els.projectSkills.value = "";
  renderProjectSkillChips();
  openModal("createProjectModal");
}

function openCreateProjectForEdit(project) {
  AppState.editProjectId = project.id;
  AppState.projectSkillsDraft = Array.isArray(project.skillsRequired) ? [...project.skillsRequired] : [];

  setProjectModalHeading(
    "Edit Project",
    "Refine your project and attract better matches",
    "Update the project details and press Enter to store each skill."
  );
  setProjectSubmitButtonText("Save Changes");

  setInputValue("projectTitle", project.title || "");
  setInputValue("projectDescription", project.description || "");
  setInputValue("projectType", project.type || "");
  setInputValue("projectStage", project.stage || "");
  setInputValue("projectMode", project.collaborationMode || "");
  setInputValue("projectCommitment", project.timeCommitment || "");
  if (els.projectSkills) els.projectSkills.value = "";
  renderProjectSkillChips();
  openModal("createProjectModal");
}

function setProjectModalHeading(kicker, title, text) {
  const modal = document.getElementById("createProjectModal");
  if (!modal) return;

  const kickerEl = modal.querySelector(".modal-header-block .section-kicker");
  const titleEl = modal.querySelector(".modal-header-block h2");
  const textEl = modal.querySelector(".modal-header-block p");

  if (kickerEl) kickerEl.textContent = kicker;
  if (titleEl) titleEl.textContent = title;
  if (textEl) textEl.textContent = text;
}

function setProjectSubmitButtonText(text) {
  const submitBtn = els.createProjectForm?.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.textContent = text;
}

async function handleCreateOrUpdateProject(event) {
  event.preventDefault();

  if (!AppState.currentUser?.uid) {
    alert("Please log in first.");
    return;
  }

  const title = els.projectTitle?.value.trim() || "";
  const description = els.projectDescription?.value.trim() || "";
  const type = els.projectType?.value || "";
  const stage = els.projectStage?.value || "";
  const collaborationMode = els.projectMode?.value || "";
  const timeCommitment = els.projectCommitment?.value || "";

  if (!title || !description || !type || !stage || !AppState.projectSkillsDraft.length || !collaborationMode || !timeCommitment) {
    alert("Please fill in all project fields and add at least one skill.");
    return;
  }

  const payload = {
    ownerUid: AppState.currentUser.uid,
    ownerId: AppState.currentUser.studentId || "",
    ownerName: AppState.currentUser.name || "",
    title,
    description,
    type,
    stage,
    skillsRequired: [...AppState.projectSkillsDraft],
    collaborationMode,
    timeCommitment,
    updatedAt: serverTimestamp()
  };

  try {
    if (AppState.editProjectId) {
      await updateDoc(doc(db, "projects", AppState.editProjectId), payload);

      await addDoc(collection(db, "notifications"), {
        recipientUid: AppState.currentUser.uid,
        type: "project_updated",
        title: "Project updated",
        message: `Your project "${title}" was updated.`,
        read: false,
        createdAt: serverTimestamp()
      });
    } else {
      await addDoc(collection(db, "projects"), {
        ...payload,
        createdAt: serverTimestamp()
      });

      await addDoc(collection(db, "notifications"), {
        recipientUid: AppState.currentUser.uid,
        type: "project_created",
        title: "Project created",
        message: `Your project "${title}" is now live.`,
        read: false,
        createdAt: serverTimestamp()
      });
    }

    closeModal("createProjectModal");
    AppState.editProjectId = null;
    AppState.projectSkillsDraft = [];
    els.createProjectForm?.reset();
    renderProjectSkillChips();
    setProjectSubmitButtonText("Create Project");
    setProjectModalHeading(
      "Create Project",
      "Turn your idea into a collaboration magnet",
      "Press Enter to store each required skill as its own chip."
    );
  } catch (error) {
    console.error("Project save failed:", error);
    alert("Failed to save project.");
  }
}

/* ---------------- FIRESTORE ACTIONS ---------------- */

async function sendCollaborationInvite(student) {
  if (!AppState.currentUser?.uid || !student?.uid) {
    alert("Missing sender or recipient information.");
    return;
  }

  if (student.isDemo) {
    alert("Demo profiles are view-only and cannot receive collaboration invites.");
    return;
  }

  if (student.uid === AppState.currentUser.uid) {
    alert("You cannot invite yourself.");
    return;
  }

  try {
    await addDoc(collection(db, "invites"), {
      senderUid: AppState.currentUser.uid,
      senderName: AppState.currentUser.name || "Student",
      senderStudentId: AppState.currentUser.studentId || "",
      recipientUid: student.uid,
      recipientName: student.name || "Student",
      status: "pending",
      createdAt: serverTimestamp()
    });

    await addDoc(collection(db, "notifications"), {
      recipientUid: student.uid,
      senderUid: AppState.currentUser.uid,
      senderName: AppState.currentUser.name || "Student",
      type: "invite_received",
      title: "New collaboration invite",
      message: `${AppState.currentUser.name || "A student"} invited you to collaborate.`,
      read: false,
      createdAt: serverTimestamp()
    });

    await addDoc(collection(db, "notifications"), {
      recipientUid: AppState.currentUser.uid,
      senderUid: AppState.currentUser.uid,
      targetUid: student.uid,
      type: "invite_sent_echo",
      title: "Invite sent",
      message: `Your collaboration invite was sent to ${student.name || "this student"}.`,
      read: false,
      createdAt: serverTimestamp()
    });

    alert(`Invite sent to ${student.name || "student"}.`);
    closeModal("profileModal");
  } catch (error) {
    console.error("Invite failed:", error);
    alert(`Failed to send collaboration invite: ${error.message}`);
  }
}

async function markNotificationRead(notificationId, silent = false) {
  if (!notificationId) return;

  try {
    const notification = AppState.notifications.find((n) => n.id === notificationId);
    if (!notification || notification.read) return;

    await updateDoc(doc(db, "notifications", notificationId), {
      read: true
    });
  } catch (error) {
    console.error("Failed to mark notification read:", error);
    if (!silent) {
      alert("Failed to update notification.");
    }
  }
}

/* ---------------- SEARCH / MATCHING ---------------- */

function handleStudentSearch(event) {
  const q = (event.target.value || "").trim().toLowerCase();

  if (!q) {
    AppState.filteredStudents = [];
  } else {
    const students = getDiscoverableStudents();
    AppState.filteredStudents = students.filter((s) => searchStudentMatch(s, q));
  }

  renderStudentGrid();
}

function searchStudentMatch(student, q) {
  const blob = [
    student.name,
    student.major,
    student.year,
    student.bio,
    student.github,
    student.linkedin,
    student.portfolio,
    student.instagram,
    ...(Array.isArray(student.skills) ? student.skills : [])
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return blob.includes(q);
}

function getDiscoverableStudents() {
  if (!AppState.currentUser?.uid) return [];
  return AppState.students.filter((s) => s.uid !== AppState.currentUser.uid);
}

function getMyProjects() {
  if (!AppState.currentUser?.uid) return [];
  return AppState.projects.filter((p) => p.ownerUid === AppState.currentUser.uid);
}

function getStudentProjects(studentUid) {
  return AppState.projects.filter((p) => p.ownerUid === studentUid);
}

function getRecommendationData() {
  const myProjects = getMyProjects();
  const matcherProfile = buildMatcherProfile(myProjects);

  const discoverable = getDiscoverableStudents();

  return discoverable
    .map((student) => {
      const studentSkillsRaw = Array.isArray(student.skills) ? student.skills : [];
      const overlaps = studentSkillsRaw.filter((skill) => matcherProfile.neededSkills.has(normalizeSkill(skill)));
      const studentProjects = getStudentProjects(student.uid);
      const studentBlob = [
        student.name,
        student.major,
        student.year,
        student.bio,
        ...studentSkillsRaw,
        ...studentProjects.flatMap((project) => [project.title, project.description, project.type, project.stage])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const keywordMatches = matcherProfile.keywords.filter((keyword) => studentBlob.includes(keyword));
      const projectTypeMatches = studentProjects.filter((project) => matcherProfile.projectTypes.has(String(project.type || "").toLowerCase()));
      const collaborationModeMatch = studentProjects.some((project) => matcherProfile.collaborationModes.has(String(project.collaborationMode || "").toLowerCase()));
      const profileStrength = [student.github, student.linkedin, student.portfolio].filter(Boolean).length;

      let score = 0;
      score += overlaps.length * 22;
      score += Math.min(keywordMatches.length, 3) * 8;
      score += Math.min(projectTypeMatches.length, 2) * 10;
      score += collaborationModeMatch ? 8 : 0;
      score += profileStrength * 4;
      score += student.bio ? 6 : 0;

      score = Math.max(Math.min(score, 98), overlaps.length || keywordMatches.length || projectTypeMatches.length ? 34 : 0);

      const reasons = [];

      if (overlaps.length) {
        reasons.push(`${overlaps.length} shared skill${overlaps.length === 1 ? "" : "s"}`);
      }

      if (keywordMatches.length) {
        reasons.push(`relevant profile keywords: ${keywordMatches.slice(0, 2).join(", ")}`);
      }

      if (projectTypeMatches.length) {
        reasons.push(`experience in ${projectTypeMatches[0].type || "similar project work"}`);
      }

      if (!reasons.length && profileStrength) {
        reasons.push("strong public project profile signals");
      }

      return {
        student,
        score,
        overlaps,
        reasons
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || (a.student.name || "").localeCompare(b.student.name || ""))
    .slice(0, 3);
}

/* ---------------- RENDER ---------------- */

function renderAll() {
  renderStats();
  renderRecommended();
  renderStudentGrid();
  renderProjects();
  renderProfile();
  renderNotifications();
  renderNotificationCount();
}

function renderStats() {
  const discoverableStudents = getDiscoverableStudents();
  const allSkills = new Set(
    AppState.students.flatMap((s) => Array.isArray(s.skills) ? s.skills : []).map(normalizeSkill)
  );

  if (els.totalStudentsStat) els.totalStudentsStat.textContent = String(discoverableStudents.length);
  if (els.totalProjectsStat) els.totalProjectsStat.textContent = String(AppState.projects.length);
  if (els.totalSkillsStat) els.totalSkillsStat.textContent = String(allSkills.size);
}

function renderRecommended() {
  if (!els.recommendedRow) return;

  const myProjects = getMyProjects();

  if (!myProjects.length) {
    els.recommendedRow.innerHTML = `
      <div class="empty-state compact">
        <div class="empty-icon">✦</div>
        <h3>AI teammate matcher is waiting for context</h3>
        <p>Create a project first to activate teammate matching.</p>
      </div>
    `;
    return;
  }

  const data = getRecommendationData();

  if (!data.length) {
    els.recommendedRow.innerHTML = `
      <div class="empty-state compact">
        <div class="empty-icon">✦</div>
        <h3>No strong matches yet</h3>
        <p>Add clearer skills, project details, or profile context to improve teammate matching.</p>
      </div>
    `;
    return;
  }

  els.recommendedRow.innerHTML = data.map(({ student, score, overlaps, reasons }) => `
    <div class="recommended-profile-card">
      <div class="profile-mini-top">
        <div class="avatar-circle">${escapeHtml(getInitials(student.name || "U"))}</div>
        <div>
          <h4>${escapeHtml(student.name || "Unnamed Student")}</h4>
          <p>${escapeHtml(getProgramLine(student))}</p>
        </div>
      </div>

      <span class="match-score">AI match ${score}%</span>
      <p class="match-rationale">${escapeHtml(buildMatchRationale(reasons))}</p>
      <p class="card-bio">${escapeHtml(student.bio || "No bio added yet.")}</p>

      <div class="tag-row">
        ${(overlaps.length ? overlaps : (student.skills || []).slice(0, 4)).map((skill) => `
          <span class="tag">${escapeHtml(skill)}</span>
        `).join("")}
      </div>

      <div class="card-action-row">
        <button class="secondary-btn" data-student-uid="${escapeHtml(student.uid)}">View Profile</button>
        <button class="invite-btn" data-invite-uid="${escapeHtml(student.uid)}" ${student.isDemo ? "disabled" : ""}>${student.isDemo ? "Demo Only" : "Invite"}</button>
      </div>
    </div>
  `).join("");
}

function renderStudentGrid() {
  if (!els.studentGrid) return;

  const students = Array.isArray(AppState.filteredStudents) ? AppState.filteredStudents : [];

  if (els.resultsCountText) {
    els.resultsCountText.textContent = `${students.length} student${students.length === 1 ? "" : "s"} shown`;
  }

  if (!students.length) {
    const hasSearch = !!((els.studentSearchInput?.value || "").trim());

    els.studentGrid.innerHTML = hasSearch
      ? `
        <div class="empty-state compact">
          <div class="empty-icon">⌕</div>
          <h3>No students found</h3>
          <p>Try another skill, keyword, or profile search.</p>
        </div>
      `
      : `
        <div class="empty-state compact">
          <div class="empty-icon">⌕</div>
          <h3>Search for collaborators</h3>
          <p>Type a skill, keyword, or technical strength to discover matching students.</p>
        </div>
      `;
    return;
  }

  els.studentGrid.innerHTML = students.map((student) => `
    <div class="student-card">
      <button class="student-card-click" data-student-uid="${escapeHtml(student.uid)}" type="button">
        <div class="student-top">
          <div class="avatar-circle">${escapeHtml(getInitials(student.name || "U"))}</div>
          <div class="student-meta">
            <h4>${escapeHtml(student.name || "Unnamed Student")}</h4>
            <p class="student-subline">${escapeHtml(getProgramLine(student))}</p>
          </div>
        </div>
      </button>

      <p class="card-bio">${escapeHtml(student.bio || "No bio added yet.")}</p>

      <div class="tag-row">
        ${(Array.isArray(student.skills) ? student.skills : []).slice(0, 6).map((skill) => `
          <span class="tag">${escapeHtml(skill)}</span>
        `).join("")}
      </div>

      <div class="card-action-row">
        <button class="secondary-btn" data-student-uid="${escapeHtml(student.uid)}" type="button">View Profile</button>
        <button class="invite-btn" data-invite-uid="${escapeHtml(student.uid)}" type="button" ${student.isDemo ? "disabled" : ""}>${student.isDemo ? "Demo Only" : "Invite"}</button>
      </div>
    </div>
  `).join("");
}

function renderProjects() {
  if (!els.projectList) return;

  const mine = getMyProjects()
    .sort((a, b) => timestampToMillis(b.createdAt) - timestampToMillis(a.createdAt));

  if (!mine.length) {
    els.projectList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✦</div>
        <h3>You have no projects yet</h3>
        <p>Create your first project to begin attracting collaborators.</p>
      </div>
    `;
    return;
  }

  els.projectList.innerHTML = mine.map((project) => `
    <div class="project-card">
      <div class="project-card-head">
        <div>
          <h4>${escapeHtml(project.title || "Untitled Project")}</h4>
          <p class="project-meta-line">
            ${escapeHtml(project.type || "Project")} · ${escapeHtml(project.stage || "Unknown stage")}
          </p>
        </div>
        <span class="project-status-pill">${escapeHtml(project.timeCommitment || "Open")}</span>
      </div>

      <p>${escapeHtml(project.description || "")}</p>

      <div class="tag-row">
        ${(Array.isArray(project.skillsRequired) ? project.skillsRequired : []).map((skill) => `
          <span class="project-skill-chip">${escapeHtml(skill)}</span>
        `).join("")}
      </div>

      <div class="project-card-footer" style="display:flex; justify-content:space-between; gap:12px; align-items:center; flex-wrap:wrap;">
        <span class="project-meta-line">${escapeHtml(project.collaborationMode || "Unknown mode")}</span>
        <button class="secondary-btn" type="button" data-edit-project-id="${escapeHtml(project.id)}">Edit Project</button>
      </div>
    </div>
  `).join("");
}

function renderProfile() {
  const u = AppState.currentUser;
  if (!u) return;

  if (els.profileName) els.profileName.textContent = u.name || "New Student";
  if (els.profileProgram) els.profileProgram.textContent = getProgramLine(u);
  if (els.profileStudentId) els.profileStudentId.textContent = u.studentId || "-";
  if (els.profileBio) els.profileBio.textContent = u.bio || "No bio added yet.";
  if (els.profileAvatarLarge) els.profileAvatarLarge.textContent = getInitials(u.name || "U");

  const skills = Array.isArray(u.skills) ? u.skills : [];

  if (els.profileSkillsWrap) {
    els.profileSkillsWrap.innerHTML = skills.length
      ? skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")
      : `<p class="placeholder-inline-text">You have not added any skills</p>`;
  }

  if (els.profileProjectsWrap) {
    const myProjects = getMyProjects();

    els.profileProjectsWrap.innerHTML = myProjects.length
      ? myProjects.map((project) => `
          <div class="profile-project-chip">
            <strong>${escapeHtml(project.title || "Untitled Project")}</strong><br />
            <span class="project-meta-line">${escapeHtml(project.type || "Project")} · ${escapeHtml(project.stage || "")}</span>
          </div>
        `).join("")
      : `<p class="placeholder-inline-text">You have no projects yet</p>`;
  }

  setSocialLink(els.profileLinkedinLink, u.linkedin);
  setSocialLink(els.profileGithubLink, u.github);
  setSocialLink(els.profilePortfolioLink, u.portfolio);
  setSocialLink(els.profileInstagramLink, u.instagram);
}

function renderNotifications() {
  if (!els.notificationsList) return;

  if (!AppState.notifications.length) {
    els.notificationsList.innerHTML = `
      <div class="empty-state compact">
        <div class="empty-icon">🔔</div>
        <h3>No notifications yet</h3>
        <p>Updates from within the platform will appear here.</p>
      </div>
    `;
    return;
  }

  els.notificationsList.innerHTML = AppState.notifications.map((notification) => {
    const unreadBadge = notification.read ? "" : `<span class="tag">New</span>`;
    const typeClass = getNotificationTypeClass(notification.type);

    return `
      <div class="notification-item ${typeClass}">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
          <div>
            <h4>${escapeHtml(notification.title || "Notification")}</h4>
            <p>${escapeHtml(notification.message || "")}</p>
            <span class="notification-time">${escapeHtml(formatTimestamp(notification.createdAt))}</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
            ${unreadBadge}
            ${notification.read ? "" : `
              <button class="secondary-btn" type="button" data-notification-id="${escapeHtml(notification.id)}">
                Mark read
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderNotificationCount() {
  if (!els.notificationCount) return;
  els.notificationCount.textContent = String(AppState.unreadNotificationCount || 0);
}

function openStudentProfile(student) {
  AppState.selectedStudent = student;
  renderStudentModal();
  openModal("profileModal");
}

function renderStudentModalIfOpen() {
  if (!AppState.selectedStudent) return;

  const refreshed = AppState.students.find((s) => s.uid === AppState.selectedStudent.uid);
  if (refreshed) {
    AppState.selectedStudent = refreshed;
    renderStudentModal();
  }
}

function renderStudentModal() {
  const student = AppState.selectedStudent;
  if (!student) return;

  const projects = getStudentProjects(student.uid);
  const links = [
    { label: "GitHub", url: student.github },
    { label: "LinkedIn", url: student.linkedin },
    { label: "Portfolio", url: student.portfolio },
    { label: "Instagram", url: student.instagram }
  ].filter((item) => !!item.url);

  if (els.modalProfileAvatar) els.modalProfileAvatar.textContent = getInitials(student.name || "U");
  if (els.modalProfileName) els.modalProfileName.textContent = student.name || "Unnamed Student";
  if (els.modalProfileProgram) els.modalProfileProgram.textContent = getProgramLine(student);
  if (els.modalProfileBio) els.modalProfileBio.textContent = student.bio || "No bio added yet.";

  if (els.modalProfileSkills) {
    const skills = Array.isArray(student.skills) ? student.skills : [];
    els.modalProfileSkills.innerHTML = skills.length
      ? skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")
      : `<p class="placeholder-inline-text">No skills listed</p>`;
  }

  if (els.modalProfileProjects) {
    els.modalProfileProjects.innerHTML = projects.length
      ? projects.map((project) => `
          <div class="profile-project-chip" style="margin-bottom:10px;">
            <strong>${escapeHtml(project.title || "Untitled Project")}</strong><br />
            <span class="project-meta-line">${escapeHtml(project.type || "Project")} · ${escapeHtml(project.stage || "")}</span>
          </div>
        `).join("")
      : `<p class="placeholder-inline-text">No projects listed</p>`;
  }

  if (els.modalProfileLinks) {
    els.modalProfileLinks.innerHTML = links.length
      ? links.map((link) => `
          <a href="${escapeAttribute(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>
        `).join("")
      : `<p class="placeholder-inline-text">No links provided</p>`;
  }

  if (els.modalInviteBtn) {
    els.modalInviteBtn.disabled = student.uid === AppState.currentUser?.uid || !!student.isDemo;
    els.modalInviteBtn.textContent = student.uid === AppState.currentUser?.uid
      ? "This is you"
      : (student.isDemo ? "Demo profile" : "Invite to Collaborate");
  }
}

/* ---------------- HELPERS ---------------- */

function getProgramLine(student) {
  const major = student?.major || "Program not added";
  const year = student?.year ? ` · ${student.year}` : "";
  return `${major}${year}`;
}

function getInitials(name) {
  if (!name) return "U";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase();
}

function normalizeSkill(skill) {
  return String(skill || "").trim().toLowerCase();
}

function hasSkill(list, value) {
  const target = normalizeSkill(value);
  return list.some((item) => normalizeSkill(item) === target);
}

function mergeRecordsByKey(primary, secondary, key) {
  const seen = new Set(primary.map((item) => item[key]));
  return [...primary, ...secondary.filter((item) => !seen.has(item[key]))];
}

function buildMatcherProfile(projects) {
  const neededSkills = new Set(
    projects.flatMap((project) => Array.isArray(project.skillsRequired) ? project.skillsRequired : []).map(normalizeSkill)
  );
  const projectTypes = new Set(projects.map((project) => String(project.type || "").toLowerCase()).filter(Boolean));
  const collaborationModes = new Set(projects.map((project) => String(project.collaborationMode || "").toLowerCase()).filter(Boolean));
  const keywords = extractProjectKeywords(projects);

  return {
    neededSkills,
    projectTypes,
    collaborationModes,
    keywords
  };
}

function extractProjectKeywords(projects) {
  const stopWords = new Set(["about", "after", "build", "for", "from", "have", "into", "project", "team", "that", "the", "this", "with", "your"]);
  const tokens = projects
    .flatMap((project) => [project.title, project.description, project.type, project.stage])
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 2 && !stopWords.has(token));

  return [...new Set(tokens)].slice(0, 8);
}

function buildMatchRationale(reasons) {
  if (!reasons.length) {
    return "Relevant profile context suggests potential teammate fit for your current work.";
  }

  return `Why this match: ${reasons.slice(0, 2).join(" and ")}.`;
}

function getNameFromEmail(email) {
  const local = String(email || "").split("@")[0] || "student";
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ") || "New Student";
}

function timestampToMillis(ts) {
  if (!ts) return 0;
  if (typeof ts?.toMillis === "function") return ts.toMillis();
  if (typeof ts === "number") return ts;
  if (typeof ts === "string") {
    const parsed = Date.parse(ts);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  if (ts.seconds) return ts.seconds * 1000;
  return 0;
}

function formatTimestamp(ts) {
  const ms = timestampToMillis(ts);
  if (!ms) return "Just now";

  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  if (days < 7) return `${days}d ago`;

  return new Date(ms).toLocaleDateString();
}

function setInputValue(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.value = value;
}

function getInputValue(id) {
  return document.getElementById(id)?.value.trim() || "";
}

function setSocialLink(anchor, url) {
  if (!anchor) return;

  const clean = String(url || "").trim();

  if (!clean) {
    anchor.href = "#";
    anchor.classList.add("disabled");
    return;
  }

  anchor.href = clean;
  anchor.classList.remove("disabled");
}

function getNotificationTypeClass(type) {
  switch (type) {
    case "invite_received":
      return "notification-item-received";
    case "invite_sent_echo":
      return "notification-item-sent";
    case "project_created":
    case "project_updated":
    case "profile_updated":
      return "notification-item-created";
    default:
      return "";
  }
}

function escapeHtml(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(v) {
  return escapeHtml(v).replaceAll("`", "&#96;");
}

function clearStudentSearchInput() {
  if (els.studentSearchInput) {
    els.studentSearchInput.value = "";
  }
}
