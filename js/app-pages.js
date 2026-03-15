(function () {
  function safeText(text) {
    return String(text || "").replace(/[&<>"]/g, function (ch) {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      };
      return map[ch];
    });
  }

  function renderStudentCard(student, projectOptions, showInvite) {
    const optionsHtml = (projectOptions || [])
      .map(function (project) {
        return '<option value="' + project.projectId + '">' + safeText(project.title) + "</option>";
      })
      .join("");

    const roleOptionsHtml = [
      "Frontend Developer",
      "ML Engineer",
      "Designer",
      "Business Lead",
      "Research Assistant"
    ].map(function (role) {
      return '<option value="' + safeText(role) + '">' + safeText(role) + "</option>";
    }).join("");

    return (
      '<article class="card">' +
      "<h3>" + safeText(student.name) + "</h3>" +
      '<p class="muted">' + safeText(student.major) + "</p>" +
      "<p>" + safeText(student.bio) + "</p>" +
      '<p class="muted">Availability: <strong>' + safeText(student.availability || 72) + '%</strong></p>' +
      '<div class="tag-list">' +
      student.skills.map(function (skill) {
        return '<span class="tag">' + safeText(skill) + "</span>";
      }).join("") +
      "</div>" +
      '<p class="muted" style="margin-top:0.7rem;">GitHub: ' + safeText(student.github || "-") + "</p>" +
      (showInvite
        ? '<div style="display:flex;gap:0.45rem;margin-top:0.8rem;align-items:center;">' +
          '<select data-target-student="' + safeText(student.studentId) + '" class="invite-project-select"><option value="">Choose project</option>' + optionsHtml + '</select>' +
          '<select data-role-student="' + safeText(student.studentId) + '" class="invite-role-select"><option value="">Choose role</option>' + roleOptionsHtml + '</select>' +
          '<button class="btn btn-primary invite-btn" data-target-student="' + safeText(student.studentId) + '">Invite</button>' +
          "</div>"
        : "") +
      "</article>"
    );
  }

  function renderLandingPage() {
    const students = window.UINBackend.getAllStudents();
    const projects = window.UINBackend.getAllProjects();
    const highlights = [
      {
        title: "Skill-Matching Engine",
        text: "Match project requirements to student skills so founders, researchers, and builders can discover each other quickly.",
        icon: "SM"
      },
      {
        title: "Thesis And Final Projects",
        text: "Students can broadcast research, thesis, and final project needs without going class to class.",
        icon: "TP"
      },
      {
        title: "Hackathon Teaming",
        text: "Form fast, balanced hackathon and startup teams with searchable skills and direct invitations.",
        icon: "HT"
      }
    ];
    const pathways = [
      {
        title: "Startup Builders",
        text: "Find technical, product, and business collaborators for student ventures."
      },
      {
        title: "Researchers",
        text: "Reach a larger pool of students for labs, thesis work, and research assistants."
      },
      {
        title: "Hackathon Teams",
        text: "Assemble designers, developers, and specialists around a project idea in minutes."
      }
    ];
    const features = [
      "Profile system with skill tags",
      "Search filtering by skill and major",
      "Direct invitations to collaborators",
      "My Projects for listing requirements",
      "Recommended collaborators page",
      "Messaging, event hosting, and public invitations placeholders"
    ];

    document.getElementById("landing-stats").innerHTML =
      '<div class="card metric"><span>Students</span><strong>' + students.length + "</strong></div>" +
      '<div class="card metric"><span>Projects</span><strong>' + projects.length + "</strong></div>" +
      '<div class="card metric"><span>Skill Tags</span><strong>' + window.UINData.skillCatalog.length + "</strong></div>";

    document.getElementById("landing-highlights").innerHTML = highlights.map(function (item) {
      return '<article class="card"><div class="feature-icon">' + safeText(item.icon) + '</div><h3>' + safeText(item.title) + '</h3><p>' + safeText(item.text) + '</p></article>';
    }).join("");

    document.getElementById("pathway-cards").innerHTML = pathways.map(function (item) {
      return '<article class="card subtle-panel"><h3>' + safeText(item.title) + '</h3><p>' + safeText(item.text) + '</p></article>';
    }).join("");

    document.getElementById("feature-cards").innerHTML = features.map(function (item, index) {
      return '<article class="card"><div class="feature-icon">0' + safeText(index + 1) + '</div><p>' + safeText(item) + '</p></article>';
    }).join("");

    const spotlight = students.slice(0, 3).map(function (student) {
      return '<div class="card"><h3>' + safeText(student.name) + '</h3><p class="muted">' + safeText(student.major) + '</p><div class="tag-list">' + student.skills.slice(0, 4).map(function (skill) {
        return '<span class="tag">' + safeText(skill) + "</span>";
      }).join("") + "</div></div>";
    }).join("");

    document.getElementById("student-spotlight").innerHTML = spotlight;
  }

  function renderDashboardPage() {
    const students = window.UINBackend.getAllStudents();
    const projects = window.UINBackend.getAllProjects();
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const invitations = window.UINBackend.getInvitationsForStudent(currentId);
    const feed = window.UINBackend.getInnovationFeed();

    document.getElementById("dashboard-metrics").innerHTML =
      '<div class="card metric"><span>Total Students</span><strong>' + students.length + "</strong></div>" +
      '<div class="card metric"><span>Active Projects</span><strong>' + projects.length + "</strong></div>" +
      '<div class="card metric"><span>Your Invitations</span><strong>' + invitations.length + "</strong></div>";

    document.getElementById("event-hosting").innerHTML =
      '<div class="notice">Event Hosting placeholder: create innovation sprints, thesis expos, and open hackathon team calls.</div>';

    document.getElementById("messaging-placeholder").innerHTML =
      '<div class="notice">Optional messaging placeholder: basic chat threads between project owners and invited collaborators can be added here.</div>';

    document.getElementById("public-invitations").innerHTML =
      projects.slice(0, 4).map(function (project) {
        return '<div class="card"><h3>' + safeText(project.title) + '</h3><p>' + safeText(project.description) + '</p><div class="tag-list">' + project.requiredSkills.map(function (skill) {
          return '<span class="tag">' + safeText(skill) + '</span>';
        }).join("") + '</div><p class="muted" style="margin-top:0.7rem;">Open public invitation from ' + safeText(window.UINApp.studentNameById(project.ownerStudentId)) + "</p></div>";
      }).join("");

    document.getElementById("innovation-feed").innerHTML = feed.map(function (project) {
      return '<article class="card"><p class="muted">' + safeText(project.opportunityType) + ' opportunity</p><h3>' + safeText(project.title) + '</h3><p>' + safeText(project.description) + '</p><div class="tag-list">' + project.requiredSkills.map(function (skill) {
        return '<span class="tag">' + safeText(skill) + '</span>';
      }).join("") + '</div><p class="muted" style="margin-top:0.8rem;">Owner: ' + safeText(project.ownerName) + ' | Newest first</p></article>';
    }).join("");
  }

  function renderProfileCreationPage() {
    const form = document.getElementById("create-profile-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const created = window.UINBackend.createStudent({
        name: data.get("name"),
        major: data.get("major"),
        bio: data.get("bio"),
        skills: window.UINApp.toSkillArray(data.get("skills")),
        portfolio: data.get("portfolio"),
        github: data.get("github"),
        linkedin: data.get("linkedin")
      });

      window.UINApp.appState.setCurrentStudentId(created.studentId);
      form.reset();
      window.UINApp.showMessage("form-feedback", "Profile created for <strong>" + safeText(created.name) + "</strong>. You are now the active demo user.", "success");
    });
  }

  function renderMyProfilePage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const student = window.UINBackend.getStudentById(currentId);
    if (!student) {
      return;
    }

    const form = document.getElementById("my-profile-form");
    form.elements.name.value = student.name;
    form.elements.major.value = student.major;
    form.elements.bio.value = student.bio;
    form.elements.skills.value = student.skills.join(", ");
    form.elements.portfolio.value = student.portfolio;
    form.elements.github.value = student.github;
    form.elements.linkedin.value = student.linkedin;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const updated = window.UINBackend.updateStudent(currentId, {
        name: data.get("name"),
        major: data.get("major"),
        bio: data.get("bio"),
        skills: window.UINApp.toSkillArray(data.get("skills")),
        portfolio: data.get("portfolio"),
        github: data.get("github"),
        linkedin: data.get("linkedin")
      });

      window.UINApp.showMessage("my-profile-feedback", "Profile updated for <strong>" + safeText(updated.name) + "</strong>.", "success");
    });

    document.getElementById("active-user-banner").innerHTML =
      '<div class="notice">Active demo user: <strong>' + safeText(student.name) + "</strong> (" + safeText(student.studentId) + ")</div>";
  }

  function renderStudentProfilesPage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const students = window.UINBackend.getAllStudents();
    const projects = window.UINBackend.getProjectsByOwner(currentId);

    document.getElementById("students-grid").innerHTML = students
      .map(function (student) {
        return renderStudentCard(student, projects, student.studentId !== currentId);
      })
      .join("");

    hookInviteButtons(currentId);
  }

  function renderSkillsListPage() {
    const allSkills = window.UINData.skillCatalog;
    document.getElementById("skills-container").innerHTML = allSkills.map(function (skill) {
      return '<span class="tag">' + safeText(skill) + "</span>";
    }).join("");
  }

  function hookInviteButtons(currentId) {
    const buttons = document.querySelectorAll(".invite-btn");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const targetStudent = button.getAttribute("data-target-student");
        const select = document.querySelector('select[data-target-student="' + targetStudent + '"]');
        const roleSelect = document.querySelector('select[data-role-student="' + targetStudent + '"]');
        const projectId = select ? select.value : "";
        const roleRequested = roleSelect ? roleSelect.value : "";

        if (!projectId) {
          window.UINApp.showMessage("invite-feedback", "Choose a project before sending an invitation.", "error");
          return;
        }

        if (!roleRequested) {
          window.UINApp.showMessage("invite-feedback", "Choose a requested role before sending an invitation.", "error");
          return;
        }

        window.UINBackend.sendInvitation(currentId, targetStudent, projectId, roleRequested);
        window.UINApp.showMessage("invite-feedback", "Invitation sent to <strong>" + safeText(window.UINApp.studentNameById(targetStudent)) + "</strong> for the <strong>" + safeText(roleRequested) + "</strong> role.", "success");
      });
    });
  }

  function renderSearchBySkillPage() {
    const form = document.getElementById("skill-search-form");
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const ownProjects = window.UINBackend.getProjectsByOwner(currentId);
    const allStudents = window.UINBackend.getAllStudents();
    const majorSelect = form.elements.major;
    const majors = Array.from(new Set(allStudents.map(function (student) {
      return student.major;
    }).filter(Boolean))).sort();

    majorSelect.innerHTML += majors.map(function (major) {
      return '<option value="' + safeText(major) + '">' + safeText(major) + '</option>';
    }).join("");

    function renderResults(skill, major, minAvailability) {
      const students = window.UINBackend.searchStudentsBySkill(skill).filter(function (student) {
        const majorMatches = !major || student.major === major;
        const availabilityMatches = Number(student.availability || 0) >= Number(minAvailability || 0);
        return student.studentId !== currentId && majorMatches && availabilityMatches;
      });

      document.getElementById("search-summary").innerHTML = '<div class="notice">Found <strong>' + safeText(students.length) + '</strong> students for skill query <strong>' + safeText(skill || 'All skills') + '</strong>' + (major ? ' in <strong>' + safeText(major) + '</strong>' : '') + '.</div>';

      document.getElementById("search-results").innerHTML = students.length
        ? students.map(function (student) {
            return renderStudentCard(student, ownProjects, true);
          }).join("")
        : '<div class="card"><p>No students found for this skill query.</p></div>';

      hookInviteButtons(currentId);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const skill = form.elements.skill.value;
      const major = form.elements.major.value;
      const availability = form.elements.availability.value;
      renderResults(skill, major, availability);
    });

    renderResults("", "", 0);
  }

  function renderFindCollaborationsPage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const ownProjects = window.UINBackend.getProjectsByOwner(currentId);
    const students = window.UINBackend.getAllStudents().filter(function (student) {
      return student.studentId !== currentId;
    });

    document.getElementById("find-collab-grid").innerHTML = students
      .slice(0, 6)
      .map(function (student) {
        return renderStudentCard(student, ownProjects, true);
      })
      .join("");

    document.getElementById("public-board").innerHTML = window.UINBackend.getAllProjects().map(function (project) {
      return '<div class="card"><h3>' + safeText(project.title) + '</h3><p>' + safeText(project.description) + '</p><p class="muted">Owner: ' + safeText(window.UINApp.studentNameById(project.ownerStudentId)) + '</p></div>';
    }).join("");

    hookInviteButtons(currentId);
  }

  function renderInvitationsPage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const invitations = window.UINBackend.getInvitationsForStudent(currentId);

    function draw() {
      const latest = window.UINBackend.getInvitationsForStudent(currentId);
      document.getElementById("invitation-list").innerHTML = latest.length
        ? latest.map(function (invitation) {
            const incoming = invitation.toStudentId === currentId;
            const actionButtons = incoming && invitation.status === "pending"
              ? '<button class="btn btn-secondary invitation-action" data-id="' + invitation.invitationId + '" data-status="accepted">Accept</button> <button class="btn btn-danger invitation-action" data-id="' + invitation.invitationId + '" data-status="declined">Decline</button>'
              : "";

            return '<article class="card"><h3>' + safeText(window.UINApp.projectNameById(invitation.projectId)) + '</h3><p class="muted">' +
              (incoming ? 'From: ' + safeText(window.UINApp.studentNameById(invitation.fromStudentId)) : 'To: ' + safeText(window.UINApp.studentNameById(invitation.toStudentId))) +
              '</p><p>Requested role: <strong>' + safeText(invitation.roleRequested || 'Collaborator') + '</strong></p><p>Status: <strong>' + safeText(invitation.status) + '</strong></p><div style="display:flex;gap:0.5rem;">' + actionButtons + '</div></article>';
          }).join("")
        : '<div class="card"><p>No invitations yet.</p></div>';

      const actions = document.querySelectorAll(".invitation-action");
      actions.forEach(function (button) {
        button.addEventListener("click", function () {
          const invitationId = button.getAttribute("data-id");
          const status = button.getAttribute("data-status");
          window.UINBackend.updateInvitationStatus(invitationId, status);
          draw();
          window.UINApp.showMessage("invitation-feedback", "Invitation updated to <strong>" + safeText(status) + "</strong>.", "success");
        });
      });
    }

    if (!invitations.length) {
      window.UINApp.showMessage("invitation-feedback", "Tip: Invite collaborators from Search by Skill or Student Profiles to populate this page.", "success");
    }

    draw();
  }

  function renderMyProjectsPage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const form = document.getElementById("create-project-form");

    function analysisCard(project) {
      const analysis = window.UINBackend.getTeamBalanceAnalysis(project.projectId);

      if (!analysis) {
        return "";
      }

      return '<div class="card subtle-panel" style="margin-top:0.9rem;">' +
        '<h3>Team Balance Analyzer</h3>' +
        '<p class="muted">Current team members: ' + analysis.teamMembers.map(function (member) {
          return safeText(member.name);
        }).join(', ') + '</p>' +
        '<p><strong>Covered Skills</strong></p><div class="tag-list">' + (analysis.coveredSkills.length ? analysis.coveredSkills.map(function (skill) {
          return '<span class="tag">' + safeText(skill) + '</span>';
        }).join('') : '<span class="muted">None yet</span>') + '</div>' +
        '<p style="margin-top:0.8rem;"><strong>Missing Skills</strong></p><div class="tag-list">' + (analysis.missingSkills.length ? analysis.missingSkills.map(function (skill) {
          return '<span class="tag tag-warning">' + safeText(skill) + '</span>';
        }).join('') : '<span class="muted">No critical gaps</span>') + '</div>' +
        '<p style="margin-top:0.8rem;">Suggested next collaborator: <strong>' + safeText(analysis.suggestedNextCollaborator) + '</strong></p>' +
        '<p class="muted">Suggested roles: ' + safeText(analysis.suggestedRoles.join(', ') || 'No additional recruiting needed') + '</p>' +
        '</div>';
    }

    function draw() {
      const ownProjects = window.UINBackend.getProjectsByOwner(currentId);
      document.getElementById("my-projects-list").innerHTML = ownProjects.length
        ? ownProjects.map(function (project) {
            return '<article class="card"><p class="muted">' + safeText(project.opportunityType) + ' opportunity</p><h3>' + safeText(project.title) + '</h3><p>' + safeText(project.description) + '</p><div class="tag-list">' + project.requiredSkills.map(function (skill) {
              return '<span class="tag">' + safeText(skill) + '</span>';
            }).join("") + '</div><p style="margin-top:0.8rem;"><a class="btn btn-secondary" href="recommended-collaborators.html?projectId=' + safeText(project.projectId) + '">Find Recommended Collaborators</a></p>' + analysisCard(project) + '</article>';
          }).join("")
        : '<div class="card"><p>You have not created any projects yet.</p></div>';
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const project = window.UINBackend.createProject({
        ownerStudentId: currentId,
        title: data.get("title"),
        description: data.get("description"),
        requiredSkills: window.UINApp.toSkillArray(data.get("requiredSkills")),
        opportunityType: data.get("opportunityType")
      });

      form.reset();
      draw();
      window.UINApp.showMessage("project-feedback", "Project <strong>" + safeText(project.title) + "</strong> created.", "success");
    });

    draw();
  }

  function renderRecommendedCollaboratorsPage() {
    const currentId = window.UINApp.appState.getCurrentStudentId();
    const ownProjects = window.UINBackend.getProjectsByOwner(currentId);
    const select = document.getElementById("project-selector");
    const roleSelect = document.getElementById("recommendation-role-selector");

    select.innerHTML = '<option value="">Select your project</option>' + ownProjects.map(function (project) {
      return '<option value="' + safeText(project.projectId) + '">' + safeText(project.title) + "</option>";
    }).join("");

    const params = new URLSearchParams(location.search);
    if (params.get("projectId")) {
      select.value = params.get("projectId");
    }

    function draw(projectId) {
      if (!projectId) {
        document.getElementById("recommendation-list").innerHTML = '<div class="card"><p>Select a project to run the skill-matching engine.</p></div>';
        return;
      }

      const project = window.UINBackend.getProjectById(projectId);
      const results = window.UINBackend.getTeamRecommendations(projectId);
      document.getElementById("recommendation-context").innerHTML = project
        ? '<div class="notice">Requirements: ' + project.requiredSkills.map(function (skill) {
            return '<span class="tag" style="margin-right:0.35rem;">' + safeText(skill) + '</span>';
          }).join("") + '<p style="margin-top:0.8rem;">AI Team Builder analyzes skills, interests, and availability to rank collaborators.</p></div>'
        : "";

      document.getElementById("recommendation-list").innerHTML = results.length
        ? results.map(function (entry) {
            return '<article class="card"><h3>' + safeText(entry.student.name) + '</h3><p class="muted">' + safeText(entry.matchPercentage) + '% skill match | Readiness score: <strong>' + safeText(entry.collaborationReadinessScore) + '</strong></p><p>' + safeText(entry.explanation) + '</p><p class="muted">Interest overlap: ' + safeText(entry.interestMatch) + '% | Availability: ' + safeText(entry.availability) + '%</p><p>Matching skills:</p><div class="tag-list">' + entry.matchingSkills.map(function (skill) {
              return '<span class="tag">' + safeText(skill) + '</span>';
            }).join("") + '</div><p style="margin-top:0.8rem;"><button class="btn btn-primary rec-invite" data-student="' + safeText(entry.student.studentId) + '" data-project="' + safeText(projectId) + '">Invite This Collaborator</button></p></article>';
          }).join("")
        : '<div class="card"><p>No matched collaborators yet. Try adding broader required skills in My Projects.</p></div>';

      const buttons = document.querySelectorAll(".rec-invite");
      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          const toStudent = button.getAttribute("data-student");
          const pid = button.getAttribute("data-project");
          const roleRequested = roleSelect ? roleSelect.value : "";

          if (!roleRequested) {
            window.UINApp.showMessage("recommendation-feedback", "Choose a role before inviting a recommended collaborator.", "error");
            return;
          }

          window.UINBackend.sendInvitation(currentId, toStudent, pid, roleRequested);
          window.UINApp.showMessage("recommendation-feedback", "Invitation sent to <strong>" + safeText(window.UINApp.studentNameById(toStudent)) + "</strong> for the <strong>" + safeText(roleRequested) + "</strong> role.", "success");
        });
      });
    }

    select.addEventListener("change", function () {
      draw(select.value);
    });

    draw(select.value);
  }

  function renderLoginPage() {
    const select = document.getElementById("demo-user-select");
    const form = document.getElementById("fake-login-form");
    const students = window.UINBackend.getAllStudents();

    select.innerHTML = students.map(function (student) {
      return '<option value="' + safeText(student.studentId) + '">' + safeText(student.name) + ' (' + safeText(student.major) + ')</option>';
    }).join("");

    select.value = window.UINApp.appState.getCurrentStudentId();

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      window.UINApp.appState.setCurrentStudentId(select.value);
      window.UINApp.showMessage("login-feedback", "Fake login successful. Active user set to <strong>" + safeText(window.UINApp.studentNameById(select.value)) + "</strong>.", "success");
    });

    document.getElementById("reset-db").addEventListener("click", function () {
      window.UINBackend.resetDb();
      location.reload();
    });
  }

  function initPage() {
    window.UINApp.injectLayout();
    const page = document.body.getAttribute("data-page");

    if (page === "landing") {
      renderLandingPage();
    }
    if (page === "dashboard") {
      renderDashboardPage();
    }
    if (page === "profile-create") {
      renderProfileCreationPage();
    }
    if (page === "my-profile") {
      renderMyProfilePage();
    }
    if (page === "student-profiles") {
      renderStudentProfilesPage();
    }
    if (page === "skill-list") {
      renderSkillsListPage();
    }
    if (page === "search-skill") {
      renderSearchBySkillPage();
    }
    if (page === "find-collaborations") {
      renderFindCollaborationsPage();
    }
    if (page === "invitations") {
      renderInvitationsPage();
    }
    if (page === "my-projects") {
      renderMyProjectsPage();
    }
    if (page === "recommended") {
      renderRecommendedCollaboratorsPage();
    }
    if (page === "login") {
      renderLoginPage();
    }
  }

  document.addEventListener("DOMContentLoaded", initPage);
})();
