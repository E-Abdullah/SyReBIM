# SyReBIM Pitch Deck Creation Brief

## Purpose of this document

This document is the complete content and production brief for creating a polished, ten page SyReBIM pitch deck as a PDF.

The coding LLM must use this document as the source of truth for the written content. It should not invent, expand, or rewrite product claims. The supplied pitch deck references are intended to guide the visual design, layout, pacing, and presentation quality. They are not sources of facts about SyReBIM.

The final deck should feel like a thoughtful founder presentation. It should be visually confident, human, technically credible, and emotionally grounded. The subject is serious, but the deck must not become sensational or exploit images of conflict.

## 1. Core assignment

Create a ten page, landscape pitch deck for **SyReBIM**, exported as a high quality PDF.

The presentation is intended for an accelerator or venture programme audience, including INSEAD Venture Lab. It must explain the problem, the product, the workflow, its current evidence, the intended users, the sustainability model, the roadmap, the founder, and the support being sought.

### Required deliverables

1. `SyReBIM_Pitch_Deck.pdf` containing exactly ten slides and ten pages.
2. The editable source used to generate the PDF, preferably HTML and CSS or another maintainable format supported by the existing environment.
3. A short `reference_analysis.md` explaining which visual principles were selected from the supplied eight pitch deck references and how they were combined into one coherent design system.
4. A contact sheet preview of all ten slides, if the implementation environment supports it.

Do not spend time creating a separate long report. The PDF is the primary deliverable.

## 2. How to use the eight reference pitch decks

Before designing anything, inspect all eight reference decks carefully. Treat them as visual and editorial references, not as templates to copy page by page.

For each reference, review:

* Overall visual identity and colour system.
* Typography, title sizing, body text sizing, and hierarchy.
* Use of whitespace and margins.
* How the opening slide establishes the subject.
* How the story moves from problem to solution and then to evidence.
* How product screenshots, photographs, diagrams, and maps are presented.
* How the deck handles numbers and evidence without overwhelming the viewer.
* How the final slide makes a request or invites action.

After reviewing all eight references, identify the strongest recurring design principles. Select one coherent visual direction for SyReBIM. Do not combine unrelated design elements simply because they appear in different references.

The final deck must feel like one presentation. It must not look like ten separate templates collected together.

### Reference use rules

* Use the references for visual inspiration and presentation craft.
* Do not copy another company's wording, logo, diagrams, proprietary illustrations, or unique slide composition.
* Do not import metrics, business claims, market figures, or partner names from the references.
* Do not imitate the reference decks so closely that SyReBIM loses its own identity.
* If a reference includes a particularly strong use of photography, typography, diagrams, or whitespace, adapt the principle to SyReBIM's content rather than reproducing the exact slide.
* Record the chosen visual principles in `reference_analysis.md`.

The eight reference files may be supplied separately from this brief. If they are not present in the working directory, do not pretend to have inspected them. Ask the user to place them in the reference folder before beginning visual design.

## 3. SyReBIM positioning and narrative

### The central idea

**Safer assessments begin with better information.**

SyReBIM exists to help engineers and field assessment teams document damage to buildings and infrastructure after conflict and disasters. Its purpose is to make field observations easier to organise, connect to relevant assets, review, and communicate during reconstruction planning.

The human purpose must be visible throughout the deck. Engineers and field inspectors may have to assess damaged structures in hazardous conditions. SyReBIM is being developed to support better documented and more carefully planned assessments. Do not claim that the software determines whether a structure is safe to enter or that it has already saved lives.

### One sentence description

SyReBIM is a free, open source toolkit that connects offline field observations of building and infrastructure damage with BIM based records, reports, and GIS outputs to support reconstruction planning.

### What makes the approach distinctive

* It is designed around the realities of field assessment, including offline data collection.
* It connects observations and photographs to building elements where a Revit model is available.
* It includes infrastructure asset documentation and synchronisation with Civil 3D.
* It moves information between field and desktop tools using a versioned `.syrebim` package.
* It produces structured reports and GIS outputs that help teams review and communicate recorded information.
* It is free and open source under the MIT licence.
* It supports Arabic and English workflows.

### Important distinction

SyReBIM records observations. It does not invent coordinates, certify structural safety, issue an occupancy decision, or replace qualified professional judgement. The software must never be described as an automated structural safety certification tool.

### Current status

SyReBIM is ready for public release. A retrospective case study has been conducted on a damaged building in Al Raqqa governorate, Syria. Observations were documented and taken into account in the assessment workflow, and reports containing photographs of the damage were exported.

No revenue has been generated to date. Do not present the retrospective case study as a live operational deployment, a paid project, an independently validated pilot, or proof of measured impact.

## 4. Audience and intended users

The toolkit is intended for:

* Engineers who document or review damage to buildings and infrastructure.
* Field assessment teams collecting observations and photographs.
* NGOs involved in assessment, rehabilitation, and reconstruction activities.
* Municipalities responsible for building and infrastructure records.

The deck should speak to both technical users and institutional decision makers. Explain the field workflow in plain language before using technical terminology.

## 5. Product components and current capabilities

Use the following descriptions as the approved product content. The deck may shorten them for layout, but it must not add functionality that is not stated here.

### ResQ for Revit

A Revit plugin that links damage records to building elements. It can annotate photographs, tag infrastructure assets, estimate indicative repair needs, and export Arabic and English PDF and XLSX reports as well as GIS maps.

### ResQ for Civil 3D

A Civil 3D plugin that synchronises infrastructure assets with the wider SyReBIM data package.

### ResQ Field

An offline Android application for collecting GPS tagged observations and photographs in the field.

### `.syrebim` package format

A versioned data package that moves assessment information between the field application and desktop tools. It is the exchange layer connecting the ecosystem.

### Bilingual Knowledge Hub

A web based knowledge resource with Arabic and English content.

### Workflow

The typical workflow is:

1. Capture observations and photographs offline in the field.
2. Export the information in a `.syrebim` package.
3. Import the package into the desktop workflow.
4. Link observations to relevant building elements in the Revit model where available.
5. Review the recorded information and its context.
6. Export structured reports and GIS maps. Indicative repair estimates may be included where sufficient inputs are available.

Infrastructure assets can also be synchronised with Civil 3D.

### Reporting and estimate language

Any cost or repair figure must be described as an **indicative planning estimate**. Never present an estimate as a contractor quotation, approved budget, or guaranteed reconstruction cost.

### Bilingual output

Use the phrase **Arabic and English reporting**. Do not imply that every individual PDF is necessarily bilingual on the same page. The product supports Arabic and English report outputs.

## 6. Safety, evidence, and professional responsibility

This is a central part of the deck, not a small disclaimer hidden in the footer.

### Approved claims

The deck may say that SyReBIM:

* Helps organise observations and photographs from damage assessments.
* Helps preserve the relationship between recorded observations and relevant building elements or infrastructure assets.
* Supports offline field documentation.
* Helps teams review what has been recorded and identify information that still needs follow up.
* Supports more careful inspection planning and communication.
* Is designed with the safety of engineers and field inspectors in mind.

### Claims that must not appear

Do not say or imply that SyReBIM:

* Determines whether a building is safe or unsafe.
* Tells a team whether it is safe to enter a building.
* Replaces structural engineers, inspectors, or qualified assessors.
* Certifies buildings or infrastructure.
* Has already reduced injuries or saved lives.
* Guarantees safer site visits.
* Detects all damage automatically.
* Uses generative AI today.

Use language such as **supports safer assessment workflows** or **helps teams plan assessments with better organised information**. Do not use **guarantees safety** or **prevents casualties**.

## 7. Institutional sustainability model

SyReBIM follows an **open source, institutionally supported hybrid sustainability model**.

The core toolkit remains free and open source under the MIT licence. The aim is to preserve access for engineers, field assessment teams, NGOs, and municipalities without a software subscription barrier.

Potential funding and support sources include:

* Universities.
* NGOs.
* UN agencies.
* Government institutions.
* Research grants.
* Technology partners.
* Individual donors.

These are potential sources only. They are not confirmed partners, funders, or supporters.

No revenue has been generated to date. The long term funding approach and routes to institutional adoption still need to be developed and validated.

Do not create subscription pricing, sales forecasts, funding totals, partner commitments, or revenue projections. Do not suggest that any organisation has agreed to support SyReBIM.

## 8. Market and adoption framing

The initial context is Syria. The relevant users are engineers, field assessment teams, NGOs, and municipalities.

The deck may explain that similar documentation challenges can arise in other conflict affected and disaster affected settings. Present this as a possible path for later expansion, not as established international demand.

Do not invent a total addressable market, serviceable market, obtainable market, market growth rate, number of NGOs, number of damaged buildings, or number of potential users.

The most credible adoption path to present is institutional engagement, evaluation, training, and pilot opportunities. These are proposed next steps, not completed partnerships.

## 9. Planned roadmap

The following items are future roadmap work. They are not current product capabilities.

### Planned feature 1: Spatial capture

Develop richer spatial capture workflows to improve how field observations and spatial information are collected and connected to the assessment record.

Do not specify hardware, accuracy, sensor support, or capture performance unless the user supplies those details.

### Planned feature 2: IFC interoperability

Expand IFC interoperability so SyReBIM can work more effectively across open BIM workflows and model exchange contexts.

Use the wording **expanded IFC interoperability** where helpful. Do not imply that full IFC interoperability is already available.

### Planned feature 3: Trained AI damage assessment assistant

Develop a trained AI assistant to support damage assessment workflows.

This is planned only. SyReBIM does not use generative AI today and the planned assistant must not be shown as an existing feature. Do not invent the model architecture, training dataset, accuracy, supported damage classes, degree of automation, or validation results.

The deck must label all three items as **Planned** or **Roadmap**, not as delivered features.

## 10. Founder information

Use this concise founder description:

**Eng. Abdullah Al Ahmed is a Syrian civil engineer and BIM professional, and the solo founder of SyReBIM. His experience spans structural engineering, BIM implementation, and multidisciplinary coordination. He has also contributed to BIM education through training activities, an OpenBIM lecture, and an online guest lecture at the University of East London.**

Do not invent a co founder, employee count, advisory board, institutional affiliation, or team member. Do not present the founder's educational or professional experience as a formal endorsement of SyReBIM.

## 11. The ask

The deck is intended to open a conversation with INSEAD Venture Lab and relevant supporters.

SyReBIM is seeking a combination of:

* Mentorship to refine the business and sustainability model.
* Guidance on institutional partnerships and pilot opportunities.
* Support with go to market strategy and adoption planning.
* Fundraising guidance and access to relevant grant or institutional funding pathways.
* Strategic feedback on scaling an open source technology initiative from Syria.

Do not ask for a specific investment amount. No amount has been provided.

---

# 12. Slide by slide content and visual direction

The following is the approved ten slide structure. The slide copy is ready to use. Keep it intact unless minor line breaks are needed for layout. Do not invent additional metrics or claims.

## Slide 1: Cover

### Slide title

**Safer assessments begin with better information.**

### Supporting copy

**SyReBIM**

A free, open source toolkit for documenting building and infrastructure damage after conflict and disasters, and supporting reconstruction planning.

**Built in Syria. Designed for field realities.**

### Human purpose line

Helping protect the engineers and field inspectors asked to assess damaged structures.

### Visual direction

Create a cinematic but restrained opening. Use one strong, genuine visual rather than a collage. The strongest option is a real photograph of a damaged building from the Al Raqqa case study, if the image is available and approved for presentation. Keep the image respectful. Do not show identifiable victims or use graphic imagery.

Place the SyReBIM logo or wordmark clearly. The title should be the main visual anchor. Use generous negative space and a disciplined type scale.

Do not use a generic AI generated image of a ruined Syrian city. Do not use a dramatic image that implies the project has conducted a large field operation.

## Slide 2: The problem

### Slide title

**The assessment itself can carry risk.**

### Main copy

Engineers and field inspectors may be asked to document buildings whose condition is not yet fully understood. Their work can expose them to the hazards they are trying to record.

Yet assessment evidence often begins in separate photographs, notes, location records, and documents. When that information remains disconnected, it becomes harder to see what has been observed, where it belongs, what remains uncertain, and what needs follow up.

In low connectivity environments, collecting and transferring information adds another layer of friction.

### Closing line

**The problem is not only collecting evidence. It is keeping that evidence useful, connected, and reviewable.**

### Visual direction

Use a clear visual contrast between fragmented records and a structured assessment record. This can be a simple editorial composition showing separate photo, note, and location elements converging into one organised record.

Do not invent an existing competitor or imply that all other assessment systems are inadequate. Do not use fake statistics about injuries, deaths, damaged buildings, or inspection failures.

## Slide 3: The solution

### Slide title

**One evidence trail, from the field to the model.**

### Main copy

SyReBIM connects offline field observations and photographs with BIM based damage records, infrastructure assets, indicative repair estimates, reports, and GIS outputs.

It helps teams organise what they have observed, preserve the context of each record, and communicate the information needed for reconstruction planning.

The aim is not to make safety decisions on behalf of engineers. It is to give professionals better organised information to review before deciding what must happen next.

### Three supporting points

**Capture offline**

Record observations and photographs in the field, including GPS tagged information.

**Connect the evidence**

Link records to relevant building elements and infrastructure assets where the required model or asset information is available.

**Make it usable**

Review the records and export reports and GIS outputs for further assessment and planning.

### Visual direction

Use a simple central product illustration or a clean workflow visual. Avoid a generic technology cloud graphic. The visual should make the field to desktop connection immediately understandable.

## Slide 4: The product

### Slide title

**A connected toolkit for damage documentation.**

### Introductory line

Each component has a defined role. Together, they support one documented workflow.

### Component copy

**ResQ Field**

An offline Android app for collecting GPS tagged observations and photographs in the field.

**ResQ for Revit**

Links damage records to building elements, annotates photographs, tags infrastructure assets, estimates indicative repair needs, and exports Arabic and English PDF and XLSX reports and GIS maps.

**ResQ for Civil 3D**

Synchronises infrastructure assets with the shared SyReBIM data package.

**`.syrebim` package**

Moves assessment information between field and desktop tools.

**Bilingual Knowledge Hub**

Provides a web based knowledge resource in Arabic and English.

### Visual direction

Use authentic screenshots of the actual Revit plugin, Android app, Civil 3D integration, report exports, and Knowledge Hub. Place each screenshot inside a consistent frame with a short label.

Prioritise the Field app and Revit plugin because they are central to the main workflow. Use no more than five visual elements. If a genuine screenshot for a component is unavailable, use a restrained text label rather than drawing a fake interface.

## Slide 5: How it works

### Slide title

**From field observation to structured report.**

### Step copy

**01. Capture**

Collect observations and photographs offline in ResQ Field.

**02. Transfer**

Package the assessment data in a `.syrebim` file and move it to the desktop workflow.

**03. Link**

Import the records into Revit and connect observations to relevant building elements where a model is available. Infrastructure assets can be synchronised with Civil 3D.

**04. Review**

Review the recorded observations and preserve their context. Missing information remains missing rather than being invented.

**05. Export**

Generate Arabic and English reports, GIS maps, and indicative repair estimates when sufficient inputs are available.

### Closing line

**A field record should remain traceable as it moves between people and tools.**

### Visual direction

Create a left to right process diagram with five stages. Use real app and desktop screenshots as supporting thumbnails if they are available. Show the `.syrebim` package as the handover point between Field and desktop tools.

Keep the diagram readable at presentation distance. Avoid technical architecture diagrams that require an engineer to decode.

## Slide 6: Intended impact and responsibility

### Slide title

**Designed to support safer assessment workflows.**

### Main copy

SyReBIM is built around a simple responsibility: the people documenting dangerous structures need information they can organise, review, and communicate.

By connecting observations, photographs, locations, and relevant model elements, the toolkit can help teams understand what has been documented, identify information gaps, and plan follow up inspections more carefully.

### Value points

* Better organised damage observations.
* A clearer link between evidence and the relevant building or infrastructure asset.
* Offline collection for field conditions where connectivity is limited.
* Reports and maps that support review and communication.

### Responsibility statement

**SyReBIM records observations. It does not certify structural safety or determine whether a building is safe to enter. Professional judgement remains essential.**

### Visual direction

Use a strong but quiet visual. Consider a photograph of a field assessment context or a close up of a documented building element paired with a real SyReBIM record. Avoid images of people entering visibly unsafe structures for dramatic effect.

This slide should communicate human purpose without claiming measured injury reduction or lives saved.

## Slide 7: Case study and current status

### Slide title

**Al Raqqa, Syria: a retrospective case study.**

### Main copy

A retrospective case study was conducted on a damaged building in Al Raqqa governorate.

Damage observations and photographs were organised through the SyReBIM assessment workflow. Reports containing photographs of the documented damage were exported, and the observations were taken into account in the assessment.

### Evidence label

**What this demonstrates**

A documented example of the damage recording and reporting workflow applied to a real damaged building.

### Status strip

**Product status:** Ready for public release.

**Revenue to date:** None generated.

### Evidence limitation

This was a retrospective case study. Do not describe it as a live field deployment, a paid project, an independent validation, or a measured impact study.

### Visual direction

This is the most important evidence slide. Use genuine case study photographs, actual exported report pages, and authentic product screenshots if these files are available. Show a small number of carefully selected examples rather than a wall of photographs.

Label the location as **Al Raqqa governorate, Syria**. Do not add a building name, street address, date, owner, exact coordinates, number of observations, or damage severity statistics unless verified source material explicitly provides them and the user approves their disclosure.

Do not fabricate before and after images, report pages, assessment scores, or map locations.

## Slide 8: Users and sustainability model

### Slide title

**An open source tool built for institutional use.**

### Section A: Who it serves

**Engineers and field assessment teams**

For documenting and reviewing building and infrastructure damage.

**NGOs**

For organising assessment records and supporting rehabilitation and reconstruction work.

**Municipalities**

For maintaining structured information about damaged buildings and infrastructure assets.

### Section B: How it can endure

SyReBIM follows an open source, institutionally supported hybrid sustainability model. The core toolkit remains free under the MIT licence.

Potential sources of support include universities, NGOs, UN agencies, government institutions, research grants, technology partners, and individual donors.

### Bottom line

**The software remains accessible. Institutional support can help sustain its development, maintenance, training, and adoption.**

### Disclosure

No revenue has been generated to date. Potential funding sources are not confirmed partnerships or commitments.

### Visual direction

Use two clear zones. One should explain the users. The other should show the sustainability model. A restrained network diagram may show the types of institutions that could support an open source initiative, but it must not contain partner logos or imply existing agreements.

Do not include invented financial projections, funding amounts, market size, pricing, or user counts.

## Slide 9: Roadmap

### Slide title

**The next step is deeper spatial understanding and interoperability.**

### Introductory copy

The current toolkit establishes the documentation and exchange workflow. The next phase is planned around richer spatial context, open model exchange, and decision support.

### Roadmap items

**Planned: Spatial capture**

Develop richer spatial capture workflows to connect field observations with their physical context.

**Planned: Expanded IFC interoperability**

Strengthen interoperability with open BIM model exchange workflows.

**Planned: Trained AI damage assessment assistant**

Develop an AI assistant to support damage assessment workflows while keeping professional review central.

### Status statement

**These are planned roadmap items. They are not features of the current public release. SyReBIM does not use generative AI today.**

### Visual direction

Use a clean three stage roadmap. Make the planned status visually unmistakable. A timeline can be used only if no dates are invented. Do not add delivery quarters, percentages, model names, accuracy rates, sensor specifications, or performance estimates.

## Slide 10: Founder and the ask

### Slide title

**Built by an engineer. Ready for the next stage.**

### Founder copy

**Eng. Abdullah Al Ahmed** is a Syrian civil engineer and BIM professional, and the solo founder of SyReBIM. His experience spans structural engineering, BIM implementation, and multidisciplinary coordination. He has also contributed to BIM education through training activities, an OpenBIM lecture, and an online guest lecture at the University of East London.

### The ask

SyReBIM is seeking support to move from a public release ready toolkit towards institutional evaluation, adoption, and long term sustainability.

**What we are looking for**

* Mentorship to refine the sustainability and business model.
* Guidance on institutional partnerships and pilot opportunities.
* Support with go to market strategy and adoption planning.
* Fundraising guidance and access to relevant grant opportunities.
* Strategic feedback on scaling an open source initiative from Syria.

### Closing line

**The ambition is simple: help the people assessing damaged places work with better information, and make that knowledge useful for recovery.**

### Visual direction

Use a professional founder portrait if an authentic image is available. If not, use the SyReBIM wordmark and a strong closing statement. Do not generate a fake portrait or add an invented team photo.

Keep the ask visible and concrete. This is the final page, so do not crowd it with a long biography.

---

# 13. Global design and production requirements

## Format

* Exactly ten slides.
* One slide per PDF page.
* Landscape 16:9 format.
* Recommended design canvas: 1920 by 1080 pixels or an equivalent vector based layout.
* Export a print quality and screen friendly PDF.
* Embed fonts where licensing permits.
* Keep all text, logos, diagrams, and screenshots inside consistent safe margins.

## Visual tone

The deck should feel cinematic through composition, contrast, pacing, and carefully chosen photography. It should not rely on theatrical language or exaggerated imagery.

Use a restrained technical and humanitarian visual language. It should feel credible to engineers, institutional reviewers, and venture programme evaluators.

Preferred qualities:

* Editorial rather than corporate template styling.
* Confident titles and clear hierarchy.
* Strong use of whitespace.
* Real product screenshots.
* Genuine case study photography.
* Simple diagrams that explain the workflow.
* Consistent spacing, alignment, and image treatment.
* Small, subtle slide numbers and restrained footer information.

Avoid:

* Generic startup illustrations.
* Generic AI generated imagery.
* Decorative 3D shapes with no meaning.
* Repeated cards on every slide.
* Excessive gradients and shadows.
* Too many icons.
* Tiny text, especially in screenshots.
* Unnecessary technical jargon.
* Dense paragraphs.
* Fake charts or fake data visualisations.
* Dramatic images of victims or graphic destruction.

## Colour and typography

Use the reference decks to guide the final palette and typography. If the SyReBIM logo includes established brand colours, preserve them. If no clear brand system is available, use a restrained palette built around a deep neutral, a warm light background, and one clear blue or teal accent.

Use no more than two type families. Ensure that the chosen fonts render correctly in PDF. If Arabic text appears inside screenshots or the deck, use fonts with reliable Arabic shaping and right to left support.

The deck itself should remain in English unless the user explicitly asks for an Arabic edition. Arabic may appear inside genuine product screenshots.

## Photography and visual assets

Prioritise authentic assets from the SyReBIM project folder and supplied technical materials.

Potential assets include:

* Actual Al Raqqa case study photographs.
* Actual exported PDF report pages.
* Real screenshots of ResQ for Revit.
* Real screenshots of ResQ Field on Android.
* Real Civil 3D integration screenshots.
* A genuine view of the bilingual Knowledge Hub.
* The actual SyReBIM logo or wordmark.

Before using a photograph, check that it is appropriate for public presentation and does not expose personal or sensitive information. If permission or provenance is unclear, do not use it.

Do not invent a screenshot. Do not draw a fictional Revit interface and present it as the working product. Do not fabricate a GIS map, coordinate, damage tag, report extract, or case study result.

If an asset is missing, use a restrained typographic or diagrammatic layout instead of fabricating visual proof. Maintain a list of any missing assets in `reference_analysis.md` or a small `assets_needed.md` file.

## Copy and writing rules

The slide copy in this brief is approved content. Use it as written. Minor line breaks are allowed. Do not write additional paragraphs to fill empty space.

The writing must sound like a real founder explaining a serious engineering problem. It should be direct, clear, professional, and human.

Avoid generic AI style phrases such as:

* Revolutionising the future.
* Unlocking unprecedented potential.
* Transforming the landscape.
* At the intersection of innovation and resilience.
* A game changing solution.
* Empowering stakeholders through cutting edge technology.

Do not use sentence fragments joined by repeated dashes. Do not use semicolons. Prefer complete sentences with natural punctuation. Avoid strings of three abstract nouns separated by commas when a concrete sentence would be clearer.

Do not create a new tagline, feature name, acronym, or product claim without approval.

## Slide density

Every slide must communicate one main idea. Use the slide titles as the narrative spine.

Keep most body copy to a few concise blocks. The deck is a visual presentation, not a report. Use diagrams, screenshots, captions, and carefully selected photography to carry information.

Do not solve a layout problem by reducing the body font to an unreadable size. Rework the composition instead.

## Accuracy and fact control

Before export, run a factual review against this brief.

Confirm all of the following:

1. SyReBIM is free and open source under the MIT licence.
2. The product is described as a documentation and reconstruction planning toolkit.
3. ResQ Field is described as an offline Android app.
4. ResQ for Revit and ResQ for Civil 3D are described only with the capabilities approved in this brief.
5. The `.syrebim` package is described as the data exchange format between field and desktop tools.
6. Arabic and English report outputs are described accurately.
7. Indicative repair estimates are not described as quotations or guaranteed costs.
8. The Al Raqqa case study is clearly labelled retrospective.
9. No revenue has been generated to date.
10. Potential supporters are not presented as confirmed partners.
11. Spatial capture, expanded IFC interoperability, and the trained AI assistant are labelled planned.
12. No generative AI capability is claimed for the current toolkit.
13. No structural safety certification or safe entry decision is claimed.
14. No claim is made that SyReBIM has already saved lives or measured injury reduction.
15. No invented market numbers, user counts, revenue projections, partnerships, dates, or performance figures appear.

## Prohibited content

Do not include any municipal QA/QC product or functionality. Do not mention it indirectly. Do not include material from unrelated SyReBIM tools simply because it appears in a technical source document.

Do not include a fabricated customer quote, testimonial, endorsement, pilot result, impact metric, grant award, investment, partnership, deployment count, or user count.

Do not use logos of universities, NGOs, UN agencies, government bodies, or technology companies as if they endorse or support SyReBIM. Their names may appear only as categories of potential institutional supporters where relevant.

## Final quality assurance

Before delivering the PDF:

* Verify the document has exactly ten pages.
* Render every PDF page to an image and inspect it visually.
* Check for text clipping, overflow, missing glyphs, broken Arabic text in screenshots, distorted images, inconsistent margins, and unreadable small text.
* Confirm that the title and story flow make sense when viewed as a slide sequence.
* Confirm that the design is consistent with the selected reference principles.
* Confirm that the deck is not overly dense and does not feel like a technical manual.
* Check all factual claims against this brief.
* Confirm that all roadmap items are clearly marked as planned.
* Confirm that the case study is described as retrospective.
* Confirm that no source reference content or unrelated company branding has been copied.

The final PDF should be suitable for sharing with an accelerator, university, NGO, or institutional partner without requiring an explanation of the design or the software behind it.

---

# 14. Final instruction to the coding LLM

Read this entire brief before starting. Inspect all eight supplied pitch deck references and the available SyReBIM assets. Use this document as the sole authority for slide wording and factual claims. Use the references to develop a coherent visual direction, not to borrow their content.

Create the ten slide PDF, the editable source, and a concise record of the design choices. Prioritise clarity, evidence, restraint, and visual quality. The result should communicate the human purpose of SyReBIM without overstating what the current software can do.
