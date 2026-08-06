# BRIDGE Website Product Blueprint

Status: Approved working brief for Sprint 1  
Last updated: August 6, 2026

## 1. Product summary

BRIDGE stands for **Breast Review & Integrated Diagnostic Gateway Environment**.

BRIDGE is a clinical decision-support application that helps doctors review mammograms, visualize regions of interest, and produce downloadable findings that include the annotated mammogram.

The marketing website must explain BRIDGE clearly without implying that it replaces a radiologist, independently diagnoses breast cancer, or guarantees a clinical outcome.

## 2. Website objective

The website should make an interested doctor or clinical decision-maker understand the product's purpose, core workflow, and value within a few minutes, then encourage them to request a demonstration.

### Primary conversion

**Request a demo**

### Secondary conversion

**See how BRIDGE works** — scrolls to the clinical workflow section.

## 3. Audiences

### Primary audience

- Radiologists and physicians involved in breast imaging
- Breast clinics and diagnostic centers
- Hospital department leaders and clinical technology evaluators

### Secondary audience

- Women seeking understandable information about breast screening
- Patient advocates and breast cancer awareness organizations

The primary page narrative addresses clinicians. The patient-awareness message supports the product mission but must not compete with the clinical call to action.

## 4. Positioning

### One-line description

**A clearer path from mammogram review to documented findings.**

### Supporting statement

BRIDGE helps clinicians review potential calcifications, inspect highlighted regions of interest, and export findings with the annotated mammogram in one focused workflow.

### Brand attributes

- Clinically credible
- Calm and reassuring
- Precise
- Human-centered
- Modern, but not futuristic or experimental

## 5. Messaging guardrails

### Preferred language

- "Supports mammogram review"
- "Identifies potential calcifications for clinician assessment"
- "Highlights regions of interest"
- "Helps document and communicate findings"
- "Designed to support, not replace, clinical judgment"

### Avoid

- "Diagnoses breast cancer"
- "Detects cancer with certainty"
- "Prevents misdiagnosis"
- "Replaces a radiologist"
- Unsupported claims about accuracy, speed, regulatory approval, security, or clinical outcomes

### Required disclaimer

BRIDGE is a clinical decision-support tool. Its output must be reviewed and interpreted by a qualified healthcare professional and should not be used as the sole basis for diagnosis or treatment.

## 6. Page structure

1. **Header**
   - BRIDGE wordmark
   - Product, Workflow, Mission, and Contact navigation
   - Request a demo call to action

2. **Hero**
   - Product-specific headline and supporting copy
   - Request a demo and See how BRIDGE works actions
   - Clinical interface-inspired product visual
   - Short decision-support label near the visual

3. **Problem and promise**
   - Explain the fragmented path between image review, region identification, and documentation
   - Position BRIDGE as one focused review workflow

4. **Core capabilities**
   - Calcification review with BI-RADS-informed organization
   - Region-of-interest visualization on the mammogram
   - Downloadable PDF findings with the annotated image

5. **Clinical workflow**
   - Review the mammogram
   - Inspect the highlighted region
   - Record and export findings

6. **Clinical value**
   - More organized review
   - Clearer visual communication
   - Easier documentation and handoff

7. **Awareness mission**
   - Encourage appropriate screening and consultation with a healthcare professional
   - Make clear that the website does not provide personal medical advice

8. **Trust and intended use**
   - Clinical decision-support disclaimer
   - No invented compliance, approval, or performance claims

9. **Final call to action**
   - Invite clinical teams to request a demonstration

10. **Footer**
    - Product navigation, intended-use summary, and contact placeholder

## 7. Visual direction

- Warm clinical palette: deep plum, soft rose, warm ivory, and restrained teal accents
- Editorial typography paired with a highly legible interface typeface
- Generous whitespace and clear content hierarchy
- Rounded forms used sparingly; avoid a generic collection of floating cards
- Product imagery should resemble an authentic mammography-review workflow without fabricating patient data
- Avoid fear-based cancer imagery and decorative medical clichés

## 8. Functional requirements

- Responsive layout for mobile, tablet, laptop, and wide screens
- Keyboard-accessible navigation and controls
- Visible focus states
- Semantic headings and landmarks
- Sufficient color contrast targeting WCAG 2.2 AA
- Reduced-motion support
- In-page navigation that works without JavaScript
- Demo request action represented honestly until a real contact destination or form is supplied

## 9. Content assumptions to validate later

- BI-RADS is used to organize or communicate clinician-reviewed findings, not to make an autonomous diagnosis
- The first release uses a demo-request link or placeholder rather than collecting protected health information
- No regulatory approval, clinical validation statistic, institutional customer, or security certification should be shown unless evidence is supplied
- Product screenshots or anonymized sample mammograms will be supplied later; Sprint 1 may use a clearly illustrative interface mockup

## 10. Sprint 1 acceptance criteria

- A responsive header and hero are implemented
- The primary and secondary calls to action work
- The hero communicates the product purpose without an autonomous-diagnosis claim
- The visual system is expressed as reusable color, type, spacing, and radius tokens
- The page has semantic landmarks, correct heading order, keyboard focus states, and reduced-motion behavior
- The site builds successfully and is reviewable in a browser

