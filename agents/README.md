# UI/UX Guide Generator for Web3 Applications

An Anthropic skill for generating comprehensive, professional UI/UX design guides specifically tailored for blockchain and web3 applications.

## Overview

This skill creates detailed design documentation for decentralized applications (dApps), covering everything from user flows and component specifications to accessibility guidelines and error handling patterns. It understands the unique challenges of blockchain UX and incorporates web3-specific design principles throughout.

## What It Does

Generates complete UI/UX design guides as professionally formatted Word documents (.docx) that include:

- **Design Principles**: Privacy-first design, progressive disclosure, asynchronous feedback, error recovery
- **User Journey Mapping**: Complete flows with state transitions
- **Component Library**: Buttons, inputs, status indicators, modals with detailed specifications
- **Screen Specifications**: Every major screen with layout and content details
- **Interaction Patterns**: Wallet connections, transactions, tooltips, validation
- **Responsive Design**: Mobile, tablet, and desktop optimizations
- **Accessibility Guidelines**: WCAG compliance, screen readers, keyboard navigation
- **Error Handling**: Common scenarios with user-friendly messages and recovery actions

## When to Use

Use this skill when you need:
- Design documentation for a new dApp or blockchain application
- UI/UX specifications for smart contract interfaces
- User flow documentation for wallet integrations
- Component libraries for web3 product teams
- Accessibility and responsive design standards
- Design handoff documentation from UX to development teams

## How to Use

### Basic Usage

Simply provide a description of your blockchain application:

```
Create a UI/UX guide for a DAO voting platform where users can view proposals, 
vote on them using their tokens, and see voting results.
```

### With Documentation

For best results, upload your project documentation:

```
[Upload system architecture doc]
Create a UI/UX guide for this zero-knowledge proof application
```

### Specify Focus Areas

Request specific sections or emphasis:

```
Generate a UI/UX guide for an NFT marketplace, with extra focus on 
accessibility and mobile experience
```

## What You Get

A comprehensive Word document with:
- ✅ Professional formatting with brand colors and consistent styling
- ✅ Detailed tables for specifications and user flows
- ✅ Clear section hierarchy with table of contents
- ✅ Web3-specific design patterns and considerations
- ✅ Actionable guidance for implementation teams
- ✅ Accessibility and responsive design coverage
- ✅ Complete error handling scenarios

## Key Features

### Web3-Specific Design Principles

The skill understands blockchain UX challenges:
- **Asynchronous operations**: Loading states, progress indicators, time estimates
- **Transaction costs**: Gas fee display, confirmation warnings
- **Privacy considerations**: ZK proofs, private data indicators
- **Wallet integration**: Connection flows, signing patterns
- **Irreversibility**: Transaction previews, confirmation patterns

### Comprehensive Coverage

Every guide includes:
- User personas and journey maps
- Component specifications with exact measurements (colors, sizes, spacing)
- Responsive breakpoints and mobile optimizations
- WCAG AA accessibility compliance
- Error messages and recovery flows
- Success and informational messaging

### Professional Output

Documents are generated using best practices:
- US Letter page size with proper margins
- Consistent heading hierarchy and styling
- Tables with DXA units (not percentages) for consistent rendering
- Professional brand colors (#2E75B6, #5B9BD5)
- Arial font for universal compatibility
- Proper page breaks and spacing

## Example Applications

This skill works great for:
- **DeFi**: DEXes, lending platforms, liquidity pools
- **NFTs**: Marketplaces, minting platforms, galleries
- **DAOs**: Voting systems, proposal management, treasury interfaces
- **Wallets**: Multi-sig wallets, account management, transaction history
- **Zero-Knowledge**: Privacy-preserving applications, ZK proof interfaces
- **Gaming**: Blockchain games, in-game economies, NFT integration

## Evaluation Cases

The skill includes 5 evaluation cases covering:
1. NFT Marketplace - buying, selling, wallet connection
2. DAO Voting Platform - proposals, voting, results
3. ZK Proof Application - privacy-first design (with sample file)
4. Multi-sig Wallet - signature collection, proposal management
5. Decentralized Exchange - token swaps, liquidity pools, slippage

## Technical Details

### Dependencies
- Uses the `docx` skill (`/mnt/skills/public/docx/SKILL.md`) for Word document generation
- Requires docx-js library for document creation
- Outputs to `/mnt/user-data/outputs/` directory

### Document Structure
Generated using docx-js with:
- Proper styles and heading hierarchy
- Numbering configs for bullets and ordered lists
- Table specifications with borders and shading
- Page configuration (US Letter, 1-inch margins)

### Quality Standards
- Specific measurements in DXA units (1440 DXA = 1 inch)
- Color codes provided for all brand colors
- Touch target sizes for mobile (minimum 44x44px)
- Contrast ratios meeting WCAG AA standards
- Loading state messaging for all async operations

## Best Practices

The skill follows these best practices:
- ✅ Always analyzes project documentation before generating
- ✅ Adapts depth based on project complexity
- ✅ Includes web3-specific considerations throughout
- ✅ Provides actionable, implementable guidance
- ✅ Uses consistent terminology and clear language
- ✅ Addresses both beginner and advanced users
- ✅ Covers edge cases and error scenarios

## Customization

The guide adapts to:
- **Project complexity**: From simple wallets to complex ZK systems
- **Audience**: Technical vs. non-technical users
- **Platform focus**: Mobile-first vs. desktop-first
- **Branding**: Custom colors and style guidelines
- **Scope**: Quick prototypes vs. comprehensive production docs

## Version History

- **Version 1.0**: Initial release with core functionality
  - 9 comprehensive sections
  - Web3-specific design principles
  - 5 evaluation cases
  - Professional Word document output

## Future Enhancements

Planned improvements:
- Visual mockup generation (when image generation available)
- Interactive prototype specifications
- Animation and transition timing details
- Design token export (JSON format)
- Figma/Sketch integration guidance

## License

This skill is created for use with Anthropic's Claude and follows Anthropic's skill guidelines.

## Support

For issues or questions about this skill:
1. Review the SKILL.md file for detailed guidance
2. Check evaluation cases for examples
3. Refer to web3 design best practices documentation
4. Contact the skill maintainer for specific issues

---

**Ready to create world-class UI/UX documentation for your web3 application? Let's get started!**
