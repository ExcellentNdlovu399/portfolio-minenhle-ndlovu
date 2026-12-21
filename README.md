# Minenhle Ndlovu | Cinematic Black & Ice Blue portfolio

A recruiter-oriented static portfolio with light/dark themes, responsive layout, project case-study pages, skills, credentials, education, learning roadmap, engineering notes and contact.

## Run
Open index.html directly or run `python -m http.server 8000` and open http://localhost:8000. No framework, dependencies or build step.

## Publish
Copy the files in this ZIP into the root of your portfolio-minenhle-ndlovu GitHub repository. Commit and push, then check Settings > Pages for your deployed branch and root directory.

## Important content notes
- Only LabSphere and UFS StayConnect appear as featured projects.
- Actual LabSphere 4.0 and StayConnect web/Android screenshots are included. LabSphere displays sample workspace data.
- The public CV is updated to classify Java under native Android development. No private referee contact details.
- AZ-900 and FNB are earned; AZ-104 is preparation only.
- Confirm your degree completion status, public availability, profile photo, credential URL and repository links before deploying. The public repository links are based on your screenshot; the web search service could not independently load them.
- The contact form opens a prefilled email draft, not a backend submission.
- The technical notes are draft educational text for your review and adaptation; no external publication is implied.
- No invented employers, endorsements, user counts, skill percentages or production deployment claims.

## Research-based design decisions
See DESIGN_RESEARCH.md for award-recognized and widely referenced examples, with the original principles applied in a visually distinct interface.

## Design & accessibility
Default cinematic midnight black and ice-blue palette with a real portrait background and optional light mode. Local DM Sans and Manrope fonts include OFL licenses. Headings scale modestly, body copy is 15–17px, common buttons and form controls are at least 44px tall. Includes keyboard focus, semantic sections, alt text, reduced motion and readable link labels. Full WCAG conformance and live visual rendering have not been verified.

## Portrait and motion
The hero uses the new supplied close-up portrait with CSS blending. The spinning canvas, floating orbs and pause button have been removed. Scroll reveals and hover transitions remain, with reduced-motion support.

## Scroll experience and showcases
The selected Cinematic visual concept is implemented as a full-width portrait hero and image-led project showcase. StayConnect combines its actual web and Android screenshots in one desktop-and-phone presentation using responsive HTML/CSS, so screenshots are not fabricated or altered. Cards and sections reveal again as they enter the viewport, and a floating contact button appears away from the hero/contact section. Interactive elements remain keyboard accessible. Scroll motion is disabled by the reduced-motion preference.
