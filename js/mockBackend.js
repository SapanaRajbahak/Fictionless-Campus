(function () {
  const STORAGE_KEY = "uin_mock_db_v1";

  function deepCopy(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function normalizedSkillList(list) {
    return (Array.isArray(list) ? list : []).map(function (item) {
      return String(item).trim();
    }).filter(Boolean);
  }

  function inferStudentInterests(student) {
    const source = [student.major, student.bio].join(" ").toLowerCase();
    const interests = [];

    if (source.includes("research") || source.includes("thesis")) {
      interests.push("Research");
    }
    if (source.includes("startup") || source.includes("product")) {
      interests.push("Startups");
    }
    if (source.includes("hackathon") || source.includes("build")) {
      interests.push("Hackathons");
    }
    if (source.includes("ai") || source.includes("machine learning")) {
      interests.push("AI");
    }

    return interests.length ? interests : [student.major || "Innovation"];
  }

  function inferOpportunityType(project) {
    const source = [project.title, project.description].join(" ").toLowerCase();
    if (source.includes("research") || source.includes("thesis") || source.includes("paper")) {
      return "research";
    }
    if (source.includes("hackathon") || source.includes("challenge")) {
      return "hackathon";
    }
    if (source.includes("final project") || source.includes("capstone")) {
      return "final project";
    }
    return "startup";
  }

  function normalizeStudent(student) {
    return Object.assign({}, student, {
      skills: normalizedSkillList(student.skills),
      interests: normalizedSkillList(student.interests && student.interests.length ? student.interests : inferStudentInterests(student)),
      availability: Math.max(50, Math.min(100, Number(student.availability) || 72))
    });
  }

  function normalizeProject(project) {
    return Object.assign({}, project, {
      requiredSkills: normalizedSkillList(project.requiredSkills),
      opportunityType: project.opportunityType || inferOpportunityType(project),
      createdAt: project.createdAt || new Date().toISOString()
    });
  }

  function normalizeInvitation(invitation) {
    return Object.assign({}, invitation, {
      roleRequested: invitation.roleRequested || "Collaborator"
    });
  }

  function normalizeDbShape(database) {
    return {
      students: (database.students || []).map(normalizeStudent),
      projects: (database.projects || []).map(normalizeProject),
      invitations: (database.invitations || []).map(normalizeInvitation)
    };
  }

  function tokenizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter(function (token) {
        return token.length > 2;
      });
  }

  function uniqueLowercase(list) {
    return Array.from(new Set((Array.isArray(list) ? list : []).map(function (item) {
      return String(item).toLowerCase();
    })));
  }

  function calculateInterestMatch(project, student) {
    const projectTokens = uniqueLowercase(
      project.requiredSkills.concat(tokenizeText(project.title)).concat(tokenizeText(project.description))
    );
    const studentTokens = uniqueLowercase((student.interests || []).concat(student.skills || []));
    const matched = studentTokens.filter(function (token) {
      return projectTokens.includes(token);
    });
    const ratio = projectTokens.length ? matched.length / projectTokens.length : 0;

    return {
      percent: Math.min(100, Math.round(ratio * 100)),
      matchedInterests: matched
    };
  }

  function roleSuggestionForSkill(skill) {
    const normalized = String(skill || "").toLowerCase();

    if (normalized.includes("react") || normalized.includes("node") || normalized.includes("frontend")) {
      return "Frontend Developer";
    }
    if (normalized.includes("machine") || normalized.includes("python") || normalized.includes("ml")) {
      return "ML Engineer";
    }
    if (normalized.includes("ui") || normalized.includes("ux") || normalized.includes("figma") || normalized.includes("design")) {
      return "Designer";
    }
    if (normalized.includes("pitch") || normalized.includes("product") || normalized.includes("market")) {
      return "Business Lead";
    }
    if (normalized.includes("research") || normalized.includes("statistics") || normalized.includes("sql")) {
      return "Research Assistant";
    }

    return "Collaborator";
  }

  function projectTeamStudentIds(projectId, invitations, projects) {
    const project = projects.find(function (item) {
      return item.projectId === projectId;
    });

    if (!project) {
      return [];
    }

    const acceptedInvitees = invitations.filter(function (invitation) {
      return invitation.projectId === projectId && invitation.status === "accepted";
    }).map(function (invitation) {
      return invitation.toStudentId;
    });

    return Array.from(new Set([project.ownerStudentId].concat(acceptedInvitees)));
  }

  function recommendationDetails(project, student) {
    const needed = uniqueLowercase(project.requiredSkills);
    const studentSkills = normalizedSkillList(student.skills);
    const matchingSkills = studentSkills.filter(function (skill) {
      return needed.includes(String(skill).toLowerCase());
    });
    const skillMatchPercent = needed.length ? Math.round((matchingSkills.length / needed.length) * 100) : 0;
    const interestMatch = calculateInterestMatch(project, student);
    const availability = Math.max(0, Math.min(100, Number(student.availability) || 0));
    const collaborationReadinessScore = Math.round(
      skillMatchPercent * 0.6 + interestMatch.percent * 0.3 + availability * 0.1
    );
    const topInterest = interestMatch.matchedInterests[0] || ((student.interests || [])[0] || "innovation work");

    return {
      student: deepCopy(student),
      matchingSkills: matchingSkills,
      matchScore: matchingSkills.length,
      matchPercentage: skillMatchPercent,
      interestMatch: interestMatch.percent,
      interestOverlap: interestMatch.matchedInterests,
      availability: availability,
      collaborationReadinessScore: collaborationReadinessScore,
      explanation: "This collaborator matches " + matchingSkills.length + " required skills and has interest in " + topInterest + "."
    };
  }

  function loadDb() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return normalizeDbShape(JSON.parse(raw));
    }

    const initial = normalizeDbShape({
      students: deepCopy(window.UINData.students),
      projects: deepCopy(window.UINData.projects),
      invitations: deepCopy(window.UINData.invitations)
    });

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
      const newStudent = normalizeStudent({
        studentId: nextId("S", db.students, "studentId"),
        name: studentData.name || "Unnamed Student",
        major: studentData.major || "Undeclared",
        bio: studentData.bio || "",
        skills: normalizedSkillList(studentData.skills),
        interests: normalizedSkillList(studentData.interests),
        availability: studentData.availability,
        portfolio: studentData.portfolio || "",
        github: studentData.github || "",
        linkedin: studentData.linkedin || ""
      });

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

      db.students[index] = normalizeStudent(Object.assign({}, db.students[index], updatedData));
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
      const newProject = normalizeProject({
        projectId: nextId("P", db.projects, "projectId"),
        ownerStudentId: projectData.ownerStudentId,
        title: projectData.title || "Untitled Project",
        description: projectData.description || "",
        requiredSkills: normalizedSkillList(projectData.requiredSkills),
        opportunityType: projectData.opportunityType,
        createdAt: projectData.createdAt
      });

      db.projects.push(newProject);
      persist();
      return deepCopy(newProject);
    },

    getProjectsByOwner: function (ownerStudentId) {
      return deepCopy(db.projects.filter(function (project) {
        return project.ownerStudentId === ownerStudentId;
      }));
    },

    sendInvitation: function (fromStudentId, toStudentId, projectId, roleRequested) {
      const invitation = normalizeInvitation({
        invitationId: nextId("I", db.invitations, "invitationId"),
        fromStudentId: fromStudentId,
        toStudentId: toStudentId,
        projectId: projectId,
        status: "pending",
        roleRequested: roleRequested
      });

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

      return db.students
        .filter(function (student) {
          return student.studentId !== project.ownerStudentId;
        })
        .map(function (student) {
          return recommendationDetails(project, student);
        })
        .filter(function (entry) {
          return entry.matchScore > 0;
        })
        .sort(function (a, b) {
          return b.collaborationReadinessScore - a.collaborationReadinessScore;
        });
    },

    getTeamRecommendations: function (projectId) {
      return deepCopy(this.getRecommendedCollaborators(projectId));
    },

    getTeamBalanceAnalysis: function (projectId) {
      const project = db.projects.find(function (item) {
        return item.projectId === projectId;
      });

      if (!project) {
        return null;
      }

      const teamIds = projectTeamStudentIds(projectId, db.invitations, db.projects);
      const coveredSkills = Array.from(new Set(
        db.students
          .filter(function (student) {
            return teamIds.includes(student.studentId);
          })
          .reduce(function (allSkills, student) {
            return allSkills.concat(student.skills || []);
          }, [])
      ));

      const missingSkills = project.requiredSkills.filter(function (skill) {
        return !coveredSkills.some(function (coveredSkill) {
          return String(coveredSkill).toLowerCase() === String(skill).toLowerCase();
        });
      });

      const suggestedRoles = Array.from(new Set(missingSkills.map(roleSuggestionForSkill)));

      return {
        projectId: projectId,
        teamMembers: deepCopy(db.students.filter(function (student) {
          return teamIds.includes(student.studentId);
        })),
        coveredSkills: coveredSkills,
        missingSkills: missingSkills,
        suggestedRoles: suggestedRoles,
        suggestedNextCollaborator: suggestedRoles[0] || "Team looks balanced"
      };
    },

    getInnovationFeed: function () {
      return deepCopy(
        db.projects
          .slice()
          .sort(function (a, b) {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          })
          .map(function (project) {
            return Object.assign({}, project, {
              ownerName: (db.students.find(function (student) {
                return student.studentId === project.ownerStudentId;
              }) || {}).name || "Unknown Student"
            });
          })
      );
    }
  };

  window.UINBackend = backend;
})();
