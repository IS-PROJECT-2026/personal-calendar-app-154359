# Project Submission Report

## 1. Student Details

- **Full Name:** Okware Collins Papa
- **GitHub Username:** okwar-e
- **Email:** collins.okware@strathmore.edu 

---

## 2. Deployed Project Link

- **Live GitHub Pages URL:** https://is-project-2026.github.io/personal-calendar-app-154359/

---

## 3. Reflection — Grounded in Your Git History

> **Rules:** Every answer below **must include a direct link** to the specific commit, PR, issue, or branch in your repository that demonstrates what you are describing. Answers without working links will not be graded. Generic explanations that could apply to any project will receive zero marks.
>
> **Marks:** A (2 marks) · B (1 mark) · C (1 mark) · D (1 mark) = **5 marks total**

### A. Your Best Commit

Paste the URL of the commit in your history that you think best demonstrates clean conventional commit practice (good type tag, clear subject, meaningful body or footer).

- **Commit URL:** https://github.com/IS-PROJECT-2026/personal-calendar-app-154359/commit/e81f0d8042697483b85341297a04cc1f46057293
- **Why this one?** I picked this commit because the message is specific and follows the conventional format (`fix:` + clear action). It documents an important merge-conflict resolution step in a way that is easy to understand when reviewing project history.

### B. A Mistake or Struggle

Link to a commit, PR, or issue where something went wrong — a bad commit message you had to fix, a branch you had to delete and recreate, a PR that needed rework, or a deployment that broke. 

- **Link to the evidence:** https://github.com/IS-PROJECT-2026/personal-calendar-app-154359/issues/6
- **What happened and how did you recover?** During deployment, the site initially returned a 404, so it looked like the app was not live. I reviewed the Pages settings, confirmed the correct source branch/folder, and then rechecked the workflow run and live URL until the deployment succeeded.

### C. A Pull Request You're Proud Of

Paste the URL of the PR that best shows your self-review process — one where the description is clear, the issue linkage is correct, and the diff tells a coherent story.

- **PR URL:** https://github.com/IS-PROJECT-2026/personal-calendar-app-154359/pull/2
- **What did you check before merging?** Before merging, I reviewed the changed files and commit message quality to make sure the update was clear and traceable. I also confirmed the branch was clean and that the PR aligned with the issue it was meant to support.

### D. One Thing You Would Do Differently

If you had to restart this project from scratch with everything you know now, name one specific workflow decision you would change (not a code change — a Git/project management decision).

- **What would you change?** I would enforce branch protection and PR-only merging much earlier in the project. That would have prevented direct commits to `main` and kept the workflow fully consistent with the assignment requirements from day one.
- **Link to the evidence of the original decision:** https://github.com/IS-PROJECT-2026/personal-calendar-app-154359/commit/a00fdee9f4f6cae2c823cb9b05238f0c5c35c512

---

## 4. Screenshots of Key GitHub Features

Demonstrate your workflow mechanics by embedding your screenshots below.

> **CRITICAL FOR WORKING IMAGES:** Do not type manual folder paths. Edit this file directly on the GitHub web interface, click on the blank line below each prompt, and **paste (Ctrl+V / Cmd+V)** your screenshot. GitHub will automatically upload the file and generate a permanent, working image link for you.

### A. Milestones and Issues
*Provide a screenshot showing your active milestone(s) and the granular tracking issues linked directly to them.*

<img width="1224" height="433" alt="Screenshot 2026-08-16 141851" src="https://github.com/user-attachments/assets/527546dc-a305-4bf8-9544-321c0a298a77" />


* **Caption:** Milestones were used to group project phases; each issue was linked before work started.

### B. Project Board
*Provide a screenshot of your GitHub Project Board with your issues organized dynamically across columns (To Do, In Progress, Done).*

<img width="1027" height="912" alt="Screenshot 2026-08-15 155101" src="https://github.com/user-attachments/assets/4691549b-7888-4cb6-8365-5a89fb021c51" />


* **Caption:** Issues were actively moved across To Do, In Progress, and Done as work progressed.

### C. Branching Architecture
*Provide a screenshot showing your local or remote Git branch list, highlighting your use of conventional, issue-linked naming patterns (e.g., `feat/`, `fix/`, `style/`).*
<img width="1335" height="637" alt="Screenshot 2026-08-16 153930" src="https://github.com/user-attachments/assets/867fa366-6b94-4f55-9e4a-569764d8186a" />



* **Caption:** Development was isolated on issue-linked branches and merged through workflow checkpoints.

### D. Pull Requests & Traceability
*Provide a screenshot of a completed or open Pull Request (PR) on GitHub that clearly shows it is linked to a related development issue.*

<img width="1277" height="754" alt="image" src="https://github.com/user-attachments/assets/0ea6d1ae-9448-4de1-bfd9-6be9d902f4d5" />


* **Caption:** This PR demonstrates review/merge workflow and links implementation changes to tracked work.

---

## 5. Merge Conflict Evidence

You must engineer **three merge conflicts**, each triggered by a **different cause** from those covered in the lecture. For Conflict 1, document the full resolution lifecycle. For Conflicts 2 and 3, provide the conflict marker screenshot and identify the cause.

> **Marks:** Conflict 1 full chronology (2 marks) · Conflict 2 (1 mark) · Conflict 3 (1 mark) · All three use distinct causes (1 mark) = **5 marks total**

---

### Conflict 1 — Full Chronology

**What cause did you use?** Same-line edit collision

#### Step 1: Generating the Clash
*Screenshot showing the merge attempt and the conflict warning.*

<img width="1044" height="393" alt="Screenshot 2026-08-16 135020" src="https://github.com/user-attachments/assets/3d76c1d6-e2bc-47c6-a92a-e1e75b4d2739" />


* **Caption:** Branches `evidence/c1-b` and `evidence/c1-a` edited the same line in `evidence/conflict_demo_1.txt`, producing a content conflict.

#### Step 2: Inside the Code Editor (Conflict Markers)
*Screenshot showing the raw, unresolved conflict markers (`<<<<<<< HEAD`, `=======`, `>>>>>>>`) in your editor.*

<img width="907" height="610" alt="image" src="https://github.com/user-attachments/assets/2bacd0ac-07fc-4277-a940-31475870d680" />



* **Caption:** Raw markers showed competing edits from both branches; the final resolution combined the intended meaning into one line.

#### Step 3: Resolution & Clean Merge
*Screenshot of your clean Git history or completed PR showing the conflict was resolved and merged.*

<img width="1277" height="754" alt="Screenshot 2026-08-16 154136" src="https://github.com/user-attachments/assets/51ed4c56-4d3f-4192-9a91-af521d89c132" />


* **Caption:** Conflict was resolved, staged, and committed with a clean merge-resolution history.

---

### Conflict 2 — Different Cause

**What cause did you use?** Delete-vs-modify collision

**Why does this cause trigger a conflict?** One branch deleted `evidence/conflict_demo_2.txt` while the other branch modified it. Git could not automatically decide whether to keep the deletion or keep the modified file, so it raised a modify/delete conflict.

<img width="1011" height="542" alt="Screenshot 2026-08-16 140116" src="https://github.com/user-attachments/assets/43e0af49-b74d-4aac-901a-23978bfe54fa" />



* **Caption:** `evidence/c2r-delete` removed `evidence/conflict_demo_2.txt` while `evidence/c2r-modify` changed it, producing `CONFLICT (modify/delete)`.

---

### Conflict 3 — Different Cause

**What cause did you use?** Rename-vs-modify collision

**Why does this cause trigger a conflict?** One branch renamed the original file and edited the renamed copy while the other branch modified the original path. Git detected competing path-history changes and surfaced a modify/delete style conflict.
<img width="1031" height="356" alt="Screenshot 2026-08-16 140639" src="https://github.com/user-attachments/assets/38eac324-5c38-4546-aeac-a04a4d7f4951" />


* **Caption:** `evidence/c3r-rename` renamed `evidence/conflict_demo_3.txt` while `evidence/c3r-modify` edited the original file path.

---
##
## 6. Feedback & Evaluation

To help improve this course for future engineering cohorts, please take 2 minutes to fill out the anonymous feedback form. Your honest review helps shape how this program is taught next semester!
- [ ] **Anonymous Evaluation Form:** [Course & Instructor Evaluation](https://forms.gle/YLybnsyXXErKEg3s9)

---
 
## Final Submission
 
Once your repository is complete, submit your work through the official submission form below. The form will **stop accepting responses after Monday, August 17th, 2026** — no late submissions will be accepted.
 
> **Submission Form:** [https://forms.gle/KrT4VxtFtkU3wtYu8](https://forms.gle/KrT4VxtFtkU3wtYu8)
