# University Innovation Network (Demo Skeleton)

A skill-based collaboration platform for university innovation where students discover teammates for startups, research, thesis/final projects, and hackathons.

## What this demo includes

- Multi-page UI skeleton with modern dashboard layout and profile cards
- Skill tags and skill-based student search
- Search filtering by skill, major, and availability
- Invitation workflow (send, accept, decline)
- My Projects page to define required skills
- Recommended Collaborators killer feature based on skill matching
- Optional messaging placeholder
- Dummy backend (mock data + localStorage persistence)
- Thesis, research, startup, and hackathon collaboration scenarios

## Pages

- `index.html` Landing
- `login.html` Fake login / demo user switch
- `profile-create.html` Profile creation
- `dashboard.html` Dashboard + event hosting + public invitations + messaging placeholder
- `my-profile.html` Profile editing
- `find-collaborations.html` Collaboration discovery
- `student-profiles.html` Browse student cards + invite
- `skill-list.html` Skill catalog
- `search-by-skill.html` Search students by skill
- `invitations.html` Invitation management
- `my-projects.html` Create/manage your projects
- `recommended-collaborators.html` Skill-matching recommendation engine

## Dummy backend API (implemented)

In `js/mockBackend.js`:

- getAllStudents()
- getStudentById(studentId)
- createStudent(studentData)
- updateStudent(studentId, updatedData)
- searchStudentsBySkill(skill)
- getStudentSkills(studentId)
- getAllProjects()
- getProjectById(projectId)
- createProject(projectData)
- getProjectsByOwner(ownerStudentId)
- sendInvitation(fromStudentId, toStudentId, projectId)
- getInvitationsForStudent(studentId)
- updateInvitationStatus(invitationId, status)
- getRecommendedCollaborators(projectId)

## Recommendation logic

- Compare project `requiredSkills` against each student's `skills`
- Exclude project owner from candidates
- Return only students with at least one matched skill
- Sort by highest number of matching skills

## Demo flow

1. Open `profile-create.html` and create a new student profile.
2. Go to `my-projects.html` and create a project with required skills.
3. Open `search-by-skill.html` and search/filter for matching students.
4. Send invitations from search or profile cards.
5. Open `invitations.html` to accept/decline incoming invites.
6. Open `recommended-collaborators.html` and select a project to see ranked matches.

## Notes

- Data is persisted in browser localStorage under `uin_mock_db_v1`.
- Use the reset button in `login.html` to restore the initial mock dataset.
