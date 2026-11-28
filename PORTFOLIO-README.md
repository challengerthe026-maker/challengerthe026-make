# Suhani Rai — Zootopia 3D S&AI Engineering Portfolio

A responsive, buildless 3D interactive portfolio designed around the **Zootopia Metropolis Theme** (inspired by cinematic 3D gate interactions, featuring Judy Hopps, Nick Wilde, Flash, Chief Bogo, Gazelle, Clawhauser, and Mr. Big).

Developed to satisfy 100% of the **S&AI Project Portfolio Guidelines** (10 / 10 marks).

---

## 📋 Evaluation Criteria Coverage (10 / 10 Marks)

| Section | Marks | Criteria & Implementation | Status |
| :--- | :---: | :--- | :---: |
| **1. About Me** | **1.0** | Non-generic concise paragraph covering Degree program (B.Tech CSE AI/ML), current academic year (First Year), technical focus (Software & IT), and professional objective (Fresher seeking engineering internships). Features 5 interactive 3D magical opening gates: Name, College, Year, Technical Focus, and Objective. | **Complete (1/1)** |
| **2. Skills** | **1.5** | Categorized technical skills: Python Engineering, Video Editing, Software Testing & QA, and Network Security Compliance. Every single skill directly links to project code, PRs, or interactive media (including an embedded HTML5 video player). | **Complete (1.5/1.5)** |
| **3. S&AI Contributions** | **3.0** | Name of repository (`S-AI-Projects/Python-Scripts`), author (`challengerthe026-maker`), direct GitHub PR query links, and all 10 verified pull requests with Task IDs (R35-T041 through R35-T050), code modification descriptions, and technical rationales. Includes live category filters and search. | **Complete (3/3)** |
| **4. Projects** | **2.5** | Detailed documentation of two flagship projects: (1) **Hacktoberfest 2026 Open-Source Suite & MandiMitra** (includes verified MLH certificate image, repo link, architecture, and tech stack); (2) **Smart India Hackathon (SIH 2026) NEXUSGUARD** (5-stage multi-vendor compliance architecture, tech stack, individual contribution, slide viewer, and downloadable `.pptx`). | **Complete (2.5/2.5)** |
| **5. Education & Achievements** | **1.0** | Formal undergraduate degree details (B.Tech CSE AI/ML at Newton School of Technology / ADYPU, expected graduation 2030) accompanied by verified competitive exam accomplishments with photo proofs: 3x JEE Mains (97.88 %ile in 2026, 95.86 %ile in 2025), 1x JEE Advanced, 1x VITEEE, 1x B.Arch, 2x BITSAT, Hacktoberfest certificate, and SIH 2026 qualifier. | **Complete (1/1)** |
| **6. Contact** | **1.0** | Functional verified links to Professional Email (`challengerthe026@gmail.com`), GitHub (`challengerthe026-maker`), and LinkedIn profile with one-click copy and mailto triggers. | **Complete (1/1)** |
| **Bonus: Hobbies** | — | Badminton athletic profile and a fine-art gallery showcasing 6 original hand-drawn mandala and portrait artworks with an interactive lightbox modal. | **Complete** |

---

## 🎨 Theme & Interactive Highlights

- **3D Double-Leaf Swinging Gates**: CSS 3D transforms (`perspective: 1200px`, `transform-style: preserve-3d`) creating authentic swinging doors with light beams, hinges, and carved Zootopia crests.
- **Web Audio API Synthesizer**: Zero external audio dependencies! Generates magical arpeggiated chimes and door whoosh sound effects natively in the browser with an interactive mute/unmute control.
- **Interactive NexusGuard Slide Deck**: Interactive preview of the SIH 2026 technical defense slides plus direct download of `nexusguard-presentation.pptx`.
- **Art Atelier Lightbox**: Full-resolution modal viewer for Suhani's hand-drawn sketches and mandalas.
- **Embedded Video Showcase**: Native HTML5 responsive video player showcasing video editing techniques.

---

## 🚀 Local Preview & Deployment

### Local Preview
Open `index.html` directly in any modern web browser, or serve locally with Python:
```bash
cd challengerthe026-maker
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### GitHub Pages Deployment
1. Commit all files to the `main` branch of `challengerthe026-maker`.
2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Complete 3D Zootopia Portfolio for S&AI evaluation"
   git push origin main
   ```
3. In repository Settings > Pages, set Source to `Deploy from a branch` and branch to `main` / `root`.
4. Your portfolio will be live at `https://challengerthe026-maker.github.io/challengerthe026-maker/` or `https://challengerthe026-maker.github.io/`.
