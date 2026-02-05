# Implementation Plan - Modern Next.js Portfolio

The user wants to migrate from the current Vite-based setup to a "Node-based React project" (interpreted as Next.js for its Node.js runtime, API capabilities, and modern status) and populate it with content from their resume.

## User Requirements
1.  **Tech Stack**: React-based, Node-based (not Vite).
    *   **Decision**: Use **Next.js**. It runs on Node.js, offers API routes ("integrate api"), and is the standard modern alternative to Vite-SPA for full-featured web apps.
2.  **Content**: Integrated from the provided specific Resume.
3.  **Design**: Modern, "Global Platform" aesthetic, animations (Framer Motion), clean UI.

## Resume Data Extraction
-   **Name**: MADHANKUMAR S
-   **Role**: B.Tech CSE (AIML) Student
-   **Contact**: 
    -   Email: kit28.24bamo036@gmail.com
    -   Phone: 9894263617
    -   Location: Coimbatore
-   **Summary**: AIML second-year student, interest in ML/real-world challenges. Exp in web tech & foundations.
-   **Education**: 
    -   KIT-Kalaignarkarunanudhi Institute Of Technology (2024-2028)
    -   B.Tech CSE (AIML), CGPA: 7.21/10.0
-   **Projects**:
    1.  **smart-face-attendance-system**: ResNet50, YOLOv8, CNN, Python. Face embeddings, real-time detection, auto attendance.
    2.  **Weather Dataset Reader**: Java, OOP, Collections, CSV. Reads weather data, processes input.
-   **Skills**: C, C++, Python, Java, DSA.
-   **Certifications**: CISCO Cyber security, CISCO Python Essentials 1,2.
-   **Competitive Programming**: 
    -   Leetcode (Max: 1356, Top 92.89%)
    -   Codeforces (Max: 830)
    -   Codechef (Max: 895, 1 Star)

## Proposed Architecture
-   **Framework**: Next.js 14+ (App Router).
-   **Styling**: Vanilla CSS (CSS Modules) for maximum control and "rich aesthetics".
-   **Animations**: Framer Motion.
-   **Structure**:
    -   `app/page.js`: Main landing page (Hero -> About -> Projects -> Contact).
    -   `app/components/...`: Reusable components.
    -   `app/api/contact/route.js`: API endpoint for contact form.

## Steps
1.  Initialize Next.js app in `c:\protfolio\portfolio-next`.
2.  Install dependencies (`framer-motion`, `lucide-react` for icons).
3.  Implement Global CSS ("token-based" colors, modern reset).
4.  Build Components with Resume Data:
    -   `Hero`: Dynamic intro with "MADHANKUMAR S".
    -   `About`: Tabs/Sections for Edu, Skills, Certs, CP.
    -   `Projects`: Cards for the 2 specific projects.
    -   `Contact`: Form + Contact details.
5.  Implement API route for form submission simulation.
6.  Verify build and run.
