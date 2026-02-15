---
name: uiux-guide
description: "Generate comprehensive UI/UX design guides for web3/blockchain applications. Use when users want to create design documentation, UI specifications, user flow diagrams, component libraries, accessibility guidelines, or interaction patterns for decentralized applications (dApps), smart contract interfaces, wallet integrations, or any blockchain-based user interface. Triggers include: 'create UI/UX guide', 'design documentation for dApp', 'user experience guidelines', 'component specifications', or any request to document design standards for crypto/web3 applications."
---

# UI/UX Guide Generator for Web3 Applications

Generate professional, comprehensive UI/UX design guides for blockchain and web3 applications. This skill produces detailed design documentation covering user flows, component specifications, accessibility standards, and interaction patterns specific to decentralized applications.

## When to Use This Skill

Use this skill when the user needs:
- Complete UI/UX design documentation for a blockchain application
- Design system specifications for dApps
- User flow documentation for wallet integrations
- Component libraries for web3 interfaces
- Accessibility and responsive design guidelines
- Error handling patterns for blockchain transactions
- Design guides for smart contract interactions

## Core Capabilities

### 1. Project Analysis
Before generating the guide, analyze the project documentation to understand:
- **Core functionality**: What does the application do?
- **User personas**: Who will use it?
- **Technical complexity**: Zero-knowledge proofs? Multi-signature? NFTs?
- **Privacy requirements**: What data should be private vs. public?
- **Blockchain interactions**: Wallet connections, transaction signing, state queries

### 2. Design Principles for Web3

Always incorporate these web3-specific design principles:

**Transparency & Trust**
- Users need to understand what's happening on-chain vs. off-chain
- Show transaction costs, confirmation times, and irreversibility
- Explain technical concepts without overwhelming users
- Build trust through clear communication about data handling

**Progressive Disclosure**
- Start simple, reveal complexity gradually
- Technical users want details; beginners need simplicity
- Use tooltips, expandable sections, and "learn more" links
- Provide both basic and advanced modes

**Asynchronous Feedback**
- Blockchain operations are inherently asynchronous
- Always show loading states with clear messages
- Provide step-by-step progress indicators
- Allow users to track transaction status
- Estimate time to completion when possible

**Error Recovery**
- Blockchain transactions can fail for many reasons
- Never leave users stuck or confused
- Provide clear, actionable error messages
- Offer retry mechanisms and alternative paths
- Link to help documentation and support

**Privacy Awareness**
- Clearly indicate what data is private vs. public
- For zero-knowledge systems, emphasize privacy guarantees
- Use visual indicators (shields, locks) to reinforce privacy
- Explain privacy features in simple terms

### 3. Document Structure

Generate guides with this comprehensive structure:

**1. Introduction**
- Purpose and scope
- Project overview
- Key design challenges
- Target audience

**2. Design Principles**
- Core principles (privacy, transparency, etc.)
- Implementation guidelines for each principle
- Examples and anti-patterns

**3. User Journey & Flow**
- Primary user flow (step-by-step)
- Detailed flow map (table format)
- State transitions
- Edge cases and alternative paths

**4. Component Library**
- Buttons (primary, secondary, disabled, loading)
- Input fields (text, number, validation states)
- Status indicators (connection, loading, privacy badges)
- Cards and containers
- Modals and overlays
- Complete specifications with colors, sizes, spacing

**5. Screen Specifications**
- Every major screen in the application
- Layout descriptions (desktop, tablet, mobile)
- Content elements with specifications
- Visual hierarchy
- Interaction zones

**6. Interaction Patterns**
- Wallet connection flow
- Transaction submission flow
- Real-time validation
- Tooltips and help system
- Copy-to-clipboard functionality
- Any app-specific patterns

**7. Responsive Design**
- Breakpoints (mobile, tablet, desktop)
- Platform-specific optimizations
- Touch targets and mobile considerations
- Progressive enhancement

**8. Accessibility Guidelines**
- WCAG compliance targets
- Screen reader support
- Keyboard navigation
- Color and visual accessibility
- Motion and animation preferences

**9. Error Handling & Messaging**
- Error message principles
- Common error scenarios with solutions
- Success and informational messages
- Warning messages
- Tone and voice guidelines

### 4. Web3-Specific Sections

Include these web3-specific considerations:

**Wallet Integration UX**
- Connection flow with clear steps
- Account display and switching
- Signature request patterns
- Network switching guidance
- Disconnection handling

**Transaction UX**
- Gas fee display and explanation
- Transaction preview before signing
- Multi-step transaction flows
- Confirmation waiting patterns
- Transaction history access

**Blockchain State**
- Real-time state updates
- Optimistic UI updates
- Handling chain reorganizations
- Displaying confirmations
- Linking to block explorers

**Smart Contract Interactions**
- Function call previews
- Parameter input validation
- Expected outcomes explanation
- Contract verification indicators
- Read vs. write operation distinction

## Output Format

Always create the guide as a `.docx` Word document using the following approach:

### Step 1: Read the DOCX Skill
```
ALWAYS start by reading /mnt/skills/public/docx/SKILL.md
```
This ensures you follow best practices for Word document creation.

### Step 2: Design the Document Structure

Use professional formatting:
- **Brand colors**: Blue (#2E75B6, #5B9BD5) for headings and accents
- **Font**: Arial throughout for universal compatibility
- **Heading hierarchy**: 
  - H1 for main sections (32pt, bold, brand color)
  - H2 for subsections (28pt, bold, brand color)
  - H3 for sub-subsections (26pt, bold, lighter blue)
- **Tables**: Use for specifications, comparisons, and structured data
  - Always set table width and column widths in DXA
  - Use ShadingType.CLEAR for cell backgrounds
  - Include cell margins for readability
- **Lists**: Use proper numbering/bullet formatting (never unicode bullets)
- **Spacing**: Generous spacing between sections for readability

### Step 3: Include Rich Content

**Tables for Specifications**
Create detailed tables for:
- Component specifications (type, usage, visual specs)
- User flow mapping (stage, user action, system response)
- Error scenarios (scenario, message, recovery actions)
- Breakpoint definitions (device, size, layout changes)

**Professional Layout**
- Title page with project name and guide version
- Table of contents (for navigation)
- Page breaks between major sections
- Consistent spacing and alignment

**Visual Descriptions**
Since this is a text document, provide detailed written descriptions of:
- Color codes and meanings
- Icon usage and placement
- Layout arrangements
- Spacing and sizing in specific units
- Animation and transition descriptions

### Step 4: Generate the Document

Create the document using docx-js with proper structure:
```javascript
const doc = new Document({
  styles: { /* proper heading styles */ },
  numbering: { /* bullet and number configs */ },
  sections: [{ 
    properties: { /* US Letter page size */ },
    children: [ /* all content */ ]
  }]
});
```

### Step 5: Save and Present

Save to `/mnt/user-data/outputs/` with a descriptive filename like:
`[ProjectName]_UIUX_Design_Guide.docx`

## Best Practices

### Content Quality
- **Be specific**: Provide exact measurements, colors, and specifications
- **Be comprehensive**: Cover all user flows and edge cases
- **Be actionable**: Every guideline should be implementable
- **Be consistent**: Use consistent terminology throughout
- **Be accessible**: Explain technical terms when first introduced

### Writing Style
- **Clear and concise**: Short paragraphs, active voice
- **Professional tone**: Formal but friendly
- **User-focused**: Always from the user's perspective
- **Educational**: Explain the "why" behind decisions
- **Non-prescriptive**: Offer options where appropriate

### Technical Accuracy
- **Verify blockchain terms**: Use correct web3 terminology
- **Accurate timing**: Realistic estimates for blockchain operations
- **Platform-aware**: Acknowledge platform-specific behaviors
- **Current standards**: Follow modern design best practices

## Example Workflow

When a user provides project documentation:

1. **Analyze the input**
   - Read any uploaded files completely
   - Identify the application type and core features
   - Note any unique technical challenges
   - Understand the target users

2. **Ask clarifying questions** (if needed)
   - What's the primary user goal?
   - Are there specific design constraints?
   - What level of technical detail is needed?
   - Any existing brand guidelines?

3. **Read the DOCX skill**
   - Always start by viewing `/mnt/skills/public/docx/SKILL.md`

4. **Generate the guide**
   - Create comprehensive content covering all sections
   - Use professional formatting with tables and structure
   - Include web3-specific considerations
   - Provide detailed specifications

5. **Create the document**
   - Write JavaScript file using docx-js
   - Generate the .docx file
   - Save to outputs directory
   - Present to user

## Customization

Adapt the guide based on:
- **Project complexity**: More complex projects need deeper technical sections
- **Audience**: Adjust technical depth based on target users
- **Platform**: Mobile-first vs. desktop-first approaches
- **Branding**: Incorporate project-specific colors and style
- **Timeline**: Quick prototypes vs. comprehensive production guides

## Quality Checklist

Before presenting the guide, verify:
- [ ] All major user flows documented
- [ ] Component library is complete and consistent
- [ ] Accessibility guidelines included
- [ ] Error handling patterns defined
- [ ] Responsive design covered
- [ ] Web3-specific interactions addressed
- [ ] Document is professionally formatted
- [ ] Tables have proper widths and styling
- [ ] Consistent terminology throughout
- [ ] Actionable guidance in every section

## Common Pitfalls to Avoid

❌ **Don't**: Use generic web design patterns without web3 context
✅ **Do**: Adapt patterns for blockchain-specific interactions

❌ **Don't**: Ignore transaction costs and timing
✅ **Do**: Design clear feedback for gas fees and confirmation times

❌ **Don't**: Assume users understand blockchain concepts
✅ **Do**: Provide progressive disclosure and education

❌ **Don't**: Create static mockups without interaction flows
✅ **Do**: Document complete user journeys with all states

❌ **Don't**: Forget about error states and edge cases
✅ **Do**: Provide comprehensive error handling guidelines

❌ **Don't**: Use percentage widths in tables
✅ **Do**: Always use DXA units for consistent rendering

## Version History Tracking

When creating guides, include:
- **Version number**: e.g., "Version 1.0"
- **Date**: Creation date
- **Scope**: What this version covers
- **Future sections**: Note any planned additions

This allows the guide to evolve with the project while maintaining clear versioning.

---

## Conclusion

This skill produces professional, comprehensive UI/UX design guides specifically tailored for blockchain and web3 applications. The guides balance technical accuracy with accessibility, providing actionable guidance for implementing excellent user experiences in decentralized applications.

The output is always a properly formatted Word document that serves as both a reference for developers and a specification for designers, ensuring consistent, high-quality user interfaces across web3 projects.
