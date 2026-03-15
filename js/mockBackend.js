(function () {
  const STORAGE_KEY = "uin_mock_db_v1";

  function deepCopy(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function loadDb() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }

    const initial = {
      students: deepCopy(window.UINData.students),
      projects: deepCopy(window.UINData.projects),
      invitations: deepCopy(window.UINData.invitations)
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }

  let db = loadDb();

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  function nextId(prefix, list, fieldName) {
    const max = list.reduce(function (acc, item) {
      const value = parseInt(String(item[fieldName]).replace(prefix, ""), 10);
      if (!Number.isNaN(value) && value > acc) {
        return value;
      }
      return acc;
    }, 0);

    return prefix + String(max + 1);
  }

  const backend = {
    resetDb: function () {
      localStorage.removeItem(STORAGE_KEY);
      db = loadDb();
      return true;
    },

    getAllStudents: function () {
      return deepCopy(db.students);
    },

    getStudentById: function (studentId) {
      return deepCopy(db.students.find(function (student) {
        return student.studentId === studentId;
      }) || null);
    },

    createStudent: function (studentData) {
      const newStudent = {
        studentId: nextId("S", db.students, "studentId"),
        name: studentData.name || "Unnamed Student",
        major: studentData.major || "Undeclared",
        bio: studentData.bio || "",
        skills: Array.isArray(studentData.skills) ? studentData.skills : [],
        portfolio: studentData.portfolio || "",
        github: studentData.github || "",
        linkedin: studentData.linkedin || ""
      };

      db.students.push(newStudent);
      persist();
      return deepCopy(newStudent);
    },

    updateStudent: function (studentId, updatedData) {
      const index = db.students.findIndex(function (student) {
        return student.studentId === studentId;
      });

      if (index === -1) {
        return null;
      }

      db.students[index] = Object.assign({}, db.students[index], updatedData);
      persist();
      return deepCopy(db.students[index]);
    },

    searchStudentsBySkill: function (skill) {
      const normalized = String(skill || "").toLowerCase().trim();
      if (!normalized) {
        return deepCopy(db.students);
      }

      const matches = db.students.filter(function (student) {
        return student.skills.some(function (item) {
          return item.toLowerCase().includes(normalized);
        });
      });

      return deepCopy(matches);
    },

    getStudentSkills: function (studentId) {
      const student = db.students.find(function (item) {
        return item.studentId === studentId;
      });
      return student ? deepCopy(student.skills) : [];
    },

    getAllProjects: function () {
      return deepCopy(db.projects);
    },

    getProjectById: function (projectId) {
      return deepCopy(db.projects.find(function (project) {
        return project.projectId === projectId;
      }) || null);
    },

    createProject: function (projectData) {
      const newProject = {
        projectId: nextId("P", db.projects, "projectId"),
        ownerStudentId: projectData.ownerStudentId,
        title: projectData.title || "Untitled Project",
        description: projectData.description || "",
        requiredSkills: Array.isArray(projectData.requiredSkills) ? projectData.requiredSkills : []
      };

      db.projects.push(newProject);
      persist();
      return deepCopy(newProject);
    },

    getProjectsByOwner: function (ownerStudentId) {
      return deepCopy(db.projects.filter(function (project) {
        return project.ownerStudentId === ownerStudentId;
      }));
    },

    sendInvitation: function (fromStudentId, toStudentId, projectId) {
      const invitation = {
        invitationId: nextId("I", db.invitations, "invitationId"),
        fromStudentId: fromStudentId,
        toStudentId: toStudentId,
        projectId: projectId,
        status: "pending"
      };

      db.invitations.push(invitation);
      persist();
      return deepCopy(invitation);
    },

    getInvitationsForStudent: function (studentId) {
      return deepCopy(db.invitations.filter(function (invitation) {
        return invitation.toStudentId === studentId || invitation.fromStudentId === studentId;
      }));
    },

    updateInvitationStatus: function (invitationId, status) {
      const valid = ["pending", "accepted", "declined"];
      if (!valid.includes(status)) {
        return null;
      }

      const index = db.invitations.findIndex(function (invitation) {
        return invitation.invitationId === invitationId;
      });

      if (index === -1) {
        return null;
      }

      db.invitations[index].status = status;
      persist();
      return deepCopy(db.invitations[index]);
    },

    getRecommendedCollaborators: function (projectId) {
      const project = db.projects.find(function (item) {
        return item.projectId === projectId;
      });

      if (!project) {
        return [];
      }

      const needed = project.requiredSkills.map(function (skill) {
        return skill.toLowerCase();
      });

      const recommendations = db.students
        .filter(function (student) {
          return student.studentId !== project.ownerStudentId;
        })
        .map(function (student) {
          const matches = student.skills.filter(function (skill) {
            return needed.includes(skill.toLowerCase());
          });

          return {
            student: deepCopy(student),
            matchingSkills: matches,
            matchScore: matches.length
          };
        })
        .filter(function (entry) {
          return entry.matchScore > 0;
        })
        .sort(function (a, b) {
          return b.matchScore - a.matchScore;
        });

      return recommendations;
    }
  };

  window.UINBackend = backend;
})();
