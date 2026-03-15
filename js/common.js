(function () {
  const appState = {
    getCurrentStudentId: function () {
      const id = localStorage.getItem("uin_current_student_id");
      if (id) {
        return id;
      }
      const first = window.UINBackend.getAllStudents()[0];
      if (!first) {
        return "";
      }
      localStorage.setItem("uin_current_student_id", first.studentId);
      return first.studentId;
    },

    setCurrentStudentId: function (id) {
      localStorage.setItem("uin_current_student_id", id);
    }
  };

  function navItems() {
    return [
      ["index.html", "Landing"],
      ["login.html", "Login"],
      ["profile-create.html", "Profile Creation"],
      ["dashboard.html", "Dashboard"],
      ["my-profile.html", "My Profile"],
      ["find-collaborations.html", "Find Collaborations"],
      ["student-profiles.html", "Student Profiles"],
      ["skill-list.html", "Skill List"],
      ["search-by-skill.html", "Search by Skill"],
      ["invitations.html", "Invitations"],
      ["my-projects.html", "My Projects"],
      ["recommended-collaborators.html", "Recommended"],
    ];
  }

  function injectLayout() {
    const path = location.pathname.split("/").pop() || "index.html";
    const active = path.toLowerCase();
    const links = navItems()
      .map(function (entry) {
        const cls = active === entry[0].toLowerCase() ? "active" : "";
        return '<a class="' + cls + '" href="' + entry[0] + '">' + entry[1] + "</a>";
      })
      .join("");

    const header =
      '<header class="topbar"><div class="shell"><a class="brand" href="index.html"><span class="brand-badge">UI</span><span>University Innovation Network</span></a><nav class="nav-links">' +
      links +
      "</nav></div></header>";

    const footer =
      '<div class="footer shell">University Innovation Network demo skeleton | Skill-matching collaboration engine for students</div>';

    const holder = document.getElementById("site-header");
    if (holder) {
      holder.innerHTML = header;
    }

    const footerHolder = document.getElementById("site-footer");
    if (footerHolder) {
      footerHolder.innerHTML = footer;
    }
  }

  function studentNameById(studentId) {
    const student = window.UINBackend.getStudentById(studentId);
    return student ? student.name : "Unknown Student";
  }

  function projectNameById(projectId) {
    const project = window.UINBackend.getProjectById(projectId);
    return project ? project.title : "Unknown Project";
  }

  function toSkillArray(csv) {
    return String(csv || "")
      .split(",")
      .map(function (item) {
        return item.trim();
      })
      .filter(Boolean);
  }

  function showMessage(targetId, message, type) {
    const el = document.getElementById(targetId);
    if (!el) {
      return;
    }

    const color = type === "error" ? "#a91b1b" : "#0c5f58";
    el.innerHTML = '<div class="notice" style="border-left-color:' + color + ';">' + message + "</div>";
  }

  window.UINApp = {
    appState: appState,
    injectLayout: injectLayout,
    studentNameById: studentNameById,
    projectNameById: projectNameById,
    toSkillArray: toSkillArray,
    showMessage: showMessage
  };
})();
