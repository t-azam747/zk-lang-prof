# UI/UX Guide Skill - Complete Package

## Package Contents

This is a complete, ready-to-use skill for Claude (Anthropic) that generates professional UI/UX design guides for blockchain and web3 applications.

### Files Included

```
uiux-guide-skill/
├── SKILL.md                    # Main skill definition (7,500+ words)
├── README.md                   # Overview and features
├── INSTALLATION.md             # Setup and usage instructions
├── evals/
│   ├── evals.json             # 5 evaluation test cases
│   └── files/
│       └── zklang_system_overview.txt  # Sample input for eval-2
```

## What This Skill Does

Creates comprehensive UI/UX design guides as professionally formatted Word documents for blockchain applications. Each guide includes:

### Core Sections (Always Included)
1. **Introduction** - Purpose, overview, challenges, audience
2. **Design Principles** - Privacy, transparency, async feedback, error recovery
3. **User Journey & Flow** - Complete flows with state transitions
4. **Component Library** - Buttons, inputs, indicators, cards, modals
5. **Screen Specifications** - Every major screen with layouts
6. **Interaction Patterns** - Wallet connection, transactions, tooltips
7. **Responsive Design** - Mobile, tablet, desktop breakpoints
8. **Accessibility Guidelines** - WCAG compliance, screen readers, keyboard nav
9. **Error Handling & Messaging** - Error scenarios with solutions

### Web3-Specific Coverage
- Wallet integration flows (MetaMask, Lace, etc.)
- Transaction UX (gas fees, confirmations, signing)
- Blockchain state handling (real-time updates, confirmations)
- Smart contract interactions (previews, parameter validation)
- Zero-knowledge proof interfaces (privacy indicators)
- Multi-signature workflows (signature collection)
- Token operations (swaps, transfers, approvals)

## Key Features

### 1. Comprehensive Documentation
Every guide is production-ready with:
- 30-50 pages of detailed specifications
- Exact measurements (colors, sizes, spacing in DXA/pixels)
- Professional tables for specifications and flows
- Clear section hierarchy with navigation
- Actionable implementation guidance

### 2. Web3 Native
Unlike generic UI/UX guides, this understands:
- Asynchronous blockchain operations
- Transaction irreversibility and costs
- Privacy considerations for ZK systems
- Wallet connection patterns
- Error scenarios unique to blockchain
- Loading states for proof generation
- Multi-step transaction flows

### 3. Professional Output
Generated documents feature:
- US Letter page size (12240 x 15840 DXA)
- Brand colors (#2E75B6, #5B9BD5)
- Arial font for compatibility
- Proper heading hierarchy
- Tables with DXA units (never percentages)
- Consistent spacing and margins
- Title page and table of contents

### 4. Adaptive Depth
The skill adjusts based on:
- Project complexity (simple wallet vs. complex DeFi)
- Target audience (technical vs. consumer)
- Platform focus (mobile-first vs. desktop)
- Specific requirements (extra accessibility detail, etc.)

## Use Cases

Perfect for:
- **DeFi Applications**: DEXes, lending, yield farming, liquidity pools
- **NFT Projects**: Marketplaces, minting platforms, galleries
- **DAO Platforms**: Governance, voting, proposals, treasury
- **Wallet Applications**: Multi-sig, account management, transaction history
- **Zero-Knowledge Apps**: Privacy-preserving systems, ZK proof interfaces
- **Gaming & Metaverse**: Blockchain games, virtual economies, NFT integration
- **Identity Solutions**: Decentralized ID, verification, credentials

## Evaluation Cases

### Test Coverage
5 comprehensive test cases covering major web3 application types:

**eval-0: NFT Marketplace**
- Features: Browse, buy, sell, wallet connection
- Validations: Gas fees, transaction confirmation, error handling

**eval-1: DAO Voting Platform**  
- Features: Proposals, token-weighted voting, results
- Validations: Vote preview, power display, real-time tallies

**eval-2: ZK Proof Application**
- Features: Privacy-first fluency verification (with sample file)
- Validations: Privacy indicators, proof generation, ZK concepts

**eval-3: Multi-sig Wallet**
- Features: Proposal creation, signature collection, execution
- Validations: Threshold display, status tracking, security emphasis

**eval-4: Decentralized Exchange**
- Features: Token swaps, liquidity pools, slippage
- Validations: Price impact, real-time updates, transaction preview

## Technical Implementation

### Dependencies
- **docx skill**: Uses `/mnt/skills/public/docx/SKILL.md` for Word generation
- **docx-js library**: Node.js library for creating .docx files
- **Computer use**: Requires Claude with file creation capabilities

### Document Generation Process
1. Read and analyze project documentation
2. Load docx skill for best practices
3. Structure content across 9 main sections
4. Create JavaScript file using docx-js
5. Generate .docx with proper formatting
6. Save to `/mnt/user-data/outputs/`
7. Present download link to user

### Quality Standards
- Specific measurements in DXA units (1440 DXA = 1 inch)
- Color codes for all brand elements (#RRGGBB format)
- Touch target minimums (44x44px mobile)
- WCAG AA contrast ratios (4.5:1 minimum)
- Loading state messages for all async operations
- Estimated timing for blockchain operations

## Installation

### Quick Install
```bash
# Copy to user skills directory
cp -r uiux-guide-skill /path/to/claude/skills/user/
```

### Verify Installation
Ask Claude:
```
Create a UI/UX guide for an NFT marketplace
```

If the skill is properly installed, Claude will:
1. Acknowledge the request
2. Read the docx skill
3. Generate a comprehensive guide
4. Output a .docx file

## Usage Examples

### Basic Usage
```
Create a UI/UX guide for a DAO voting platform
```

### With Context
```
I'm building a zero-knowledge proof application for 
verifying credentials. Create a comprehensive UI/UX guide 
focusing on privacy-first design.
```

### With Documentation
```
[Upload system architecture]
Generate a UI/UX design guide for this DeFi application
```

### Specific Requests
```
Create a UI/UX guide for my multi-sig wallet, with 
extra detail on accessibility and mobile optimization
```

## Output Example

For a typical request, you receive a document with:

**Page Count**: 30-50 pages  
**Word Count**: 8,000-15,000 words  
**Tables**: 10-15 specification tables  
**Sections**: 9 major sections + subsections  
**Format**: Professional .docx (Microsoft Word)

**Sample Sections**:
- Introduction (2-3 pages)
- Design Principles (3-4 pages)
- User Journey (4-5 pages with flow table)
- Component Library (5-7 pages with specs)
- Screen Specifications (8-12 pages)
- Interaction Patterns (4-5 pages)
- Responsive Design (3-4 pages)
- Accessibility (4-5 pages)
- Error Handling (3-4 pages)

## Customization Options

### Adjust Scope
- "Focus on just the wallet connection flow"
- "Emphasize accessibility throughout"
- "Add extra detail on error scenarios"
- "Include advanced technical mode toggle"

### Brand Integration
- "Use our brand colors: #FF6B6B and #4ECDC4"
- "Follow our existing component naming"
- "Match our current design system"

### Platform Focus
- "Mobile-first design approach"
- "Desktop-focused with mobile as secondary"
- "Equal weight to all platforms"
- "Include tablet-specific optimizations"

## Integration with Teams

The generated guides serve as:
- **Design Handoff**: Detailed specs for developers
- **Component Library**: Foundation for design systems
- **Documentation**: Reference for product teams
- **Onboarding**: Training material for new team members
- **Stakeholder Communication**: Professional presentation docs

## Version History

**Version 1.0** (Current)
- Initial release
- 9 comprehensive sections
- 5 evaluation cases
- Web3-specific design principles
- Professional Word document output
- Complete documentation

**Planned Enhancements** (Future)
- Visual mockup generation
- Interactive prototype specs
- Design token JSON export
- Figma/Sketch integration
- Animation timing details

## Support & Contribution

### Getting Help
1. Review SKILL.md for detailed capabilities
2. Check README.md for features and examples
3. Read INSTALLATION.md for setup instructions
4. Examine eval cases for usage patterns
5. Ask Claude directly for clarifications

### Best Practices
- Provide context about your application
- Upload documentation when available
- Specify focus areas if needed
- Iterate on generated output
- Share feedback for improvements

## License & Usage

This skill is created for Anthropic's Claude and follows their skill development guidelines. It's designed for:
- Internal team use
- Client project documentation
- Product development workflows
- Design system foundations

## Technical Notes

### File Formats
- **Input**: Text descriptions, uploaded docs (.txt, .md, .pdf)
- **Output**: Microsoft Word (.docx) format
- **Structure**: Follows OpenXML standards
- **Compatibility**: Works with Word, Google Docs, LibreOffice

### Performance
- **Generation Time**: 30-90 seconds typical
- **Document Size**: 100-500 KB typical
- **Memory Usage**: Minimal (docx-js efficient)
- **Parallel Processing**: Single document at a time

### Limitations
- Text-based output (no visual mockups yet)
- Requires docx skill availability
- Single document per invocation
- English language only (currently)

## Quick Reference

### Trigger Phrases
- "create UI/UX guide"
- "generate design documentation"
- "UI specifications for"
- "UX design guide for"
- "component library for"

### Best For
✅ Blockchain applications  
✅ DeFi platforms  
✅ NFT projects  
✅ DAO interfaces  
✅ Wallet applications  
✅ ZK proof systems  
✅ Web3 games  

### Not Ideal For
❌ Traditional web apps (no blockchain)  
❌ Visual mockup creation  
❌ Interactive prototypes  
❌ Native mobile apps (iOS/Android specific)  

## Success Metrics

A good output should have:
- [ ] All 9 sections present and complete
- [ ] Tables properly formatted (DXA units)
- [ ] Specific measurements provided
- [ ] Web3 patterns addressed
- [ ] Error scenarios covered
- [ ] Accessibility guidelines included
- [ ] Professional formatting throughout
- [ ] Actionable implementation guidance

## Summary

This is a complete, production-ready skill for generating professional UI/UX design guides for blockchain applications. It combines:
- Deep web3 domain knowledge
- Professional documentation standards
- Comprehensive coverage of UX concerns
- Practical, actionable guidance
- Beautiful, consistent formatting

**Ready to use. Ready to impress. Ready for web3.** 🚀

---

For questions, issues, or enhancements, engage with Claude using the skill and provide feedback on the generated outputs.
