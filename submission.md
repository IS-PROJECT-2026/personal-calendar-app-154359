# Project Submission Report

## 1. Student Details

- **Full Name:** Okware Collins Papa
- **GitHub Username:** okwar-e
- **Email:** collins.okware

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

- **Commit URL:** [Paste the full GitHub commit URL here]
- **Why this one?** [1–2 sentences explaining what makes this commit well-structured]

### B. A Mistake or Struggle

Link to a commit, PR, or issue where something went wrong — a bad commit message you had to fix, a branch you had to delete and recreate, a PR that needed rework, or a deployment that broke. 

- **Link to the evidence:** [Paste URL here]
- **What happened and how did you recover?** [2–3 sentences]

### C. A Pull Request You're Proud Of

Paste the URL of the PR that best shows your self-review process — one where the description is clear, the issue linkage is correct, and the diff tells a coherent story.

- **PR URL:** [Paste the full GitHub PR URL here]
- **What did you check before merging?** [1–2 sentences on what you reviewed]

### D. One Thing You Would Do Differently

If you had to restart this project from scratch with everything you know now, name one specific workflow decision you would change (not a code change — a Git/project management decision).

- **What would you change?** [1–2 sentences]
- **Link to the evidence of the original decision:** [Paste URL to the commit, branch, or issue that shows the decision you'd redo]

---

## 4. Screenshots of Key GitHub Features

Demonstrate your workflow mechanics by embedding your screenshots below.

> **CRITICAL FOR WORKING IMAGES:** Do not type manual folder paths. Edit this file directly on the GitHub web interface, click on the blank line below each prompt, and **paste (Ctrl+V / Cmd+V)** your screenshot. GitHub will automatically upload the file and generate a permanent, working image link for you.

### A. Milestones and Issues
*Provide a screenshot showing your active milestone(s) and the granular tracking issues linked directly to them.*

[PASTE: Milestone 3 page screenshot showing linked issues #6, #7, #8]

* **Caption:** Milestones were used to group project phases; each issue was linked before work started.

### B. Project Board
*Provide a screenshot of your GitHub Project Board with your issues organized dynamically across columns (To Do, In Progress, Done).*

[PASTE: Personal Calendar Workflow board screenshot with To Do / In Progress / Done columns]

* **Caption:** Issues were actively moved across To Do, In Progress, and Done as work progressed.

### C. Branching Architecture
*Provide a screenshot showing your local or remote Git branch list, highlighting your use of conventional, issue-linked naming patterns (e.g., `feat/`, `fix/`, `style/`).*

[PASTE: Terminal screenshot of git branch list showing feat/* and fix/* issue-linked branches]

* **Caption:** Development was isolated on issue-linked branches and merged through workflow checkpoints.

### D. Pull Requests & Traceability
*Provide a screenshot of a completed or open Pull Request (PR) on GitHub that clearly shows it is linked to a related development issue.*

[PASTE: PR #2 screenshot showing merge and issue traceability details]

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

[PASTE SCREENSHOT OF ATTEMPTED MERGE / TERMINAL WARNING HERE]

* **Caption:** Branches `evidence/c1-b` and `evidence/c1-a` edited the same line in `evidence/conflict_demo_1.txt`, producing a content conflict.

#### Step 2: Inside the Code Editor (Conflict Markers)
*Screenshot showing the raw, unresolved conflict markers (`<<<<<<< HEAD`, `=======`, `>>>>>>>`) in your editor.*

[PASTE SCREENSHOT OF RAW CONFLICT MARKERS HERE]

* **Caption:** Raw markers showed competing edits from both branches; the final resolution combined the intended meaning into one line.

#### Step 3: Resolution & Clean Merge
*Screenshot of your clean Git history or completed PR showing the conflict was resolved and merged.*

[PASTE SCREENSHOT OF CLEAN RESOLUTION HERE]

* **Caption:** Conflict was resolved, staged, and committed with a clean merge-resolution history.

---

### Conflict 2 — Different Cause

**What cause did you use?** Delete-vs-modify collision

**Why does this cause trigger a conflict?** One branch deleted `evidence/conflict_demo_2.txt` while the other branch modified it. Git could not automatically decide whether to keep the deletion or keep the modified file, so it raised a modify/delete conflict.

[PASTE SCREENSHOT OF CONFLICT MARKERS FOR CONFLICT 2 HERE]

* **Caption:** `evidence/c2r-delete` removed `evidence/conflict_demo_2.txt` while `evidence/c2r-modify` changed it, producing `CONFLICT (modify/delete)`.

---

### Conflict 3 — Different Cause

**What cause did you use?** Rename-vs-modify collision

**Why does this cause trigger a conflict?** One branch renamed the original file and edited the renamed copy while the other branch modified the original path. Git detected competing path-history changes and surfaced a modify/delete style conflict.

[PASTE SCREENSHOT OF CONFLICT MARKERS FOR CONFLICT 3 HERE]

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
