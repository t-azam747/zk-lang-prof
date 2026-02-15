# Installation & Usage Guide

## Quick Start

### 1. Install the Skill

Copy the `uiux-guide-skill` directory to your Claude skills folder:

```bash
# For user skills (recommended)
cp -r uiux-guide-skill /path/to/skills/user/

# For example skills (if testing)
cp -r uiux-guide-skill /path/to/skills/examples/
```

### 2. Verify Installation

The skill will be available when Claude sees these trigger phrases:
- "create UI/UX guide"
- "design documentation for dApp"
- "user experience guidelines"
- "component specifications"
- "generate UX design guide"

### 3. Basic Usage

Simply ask Claude:

```
Create a UI/UX guide for [your blockchain application]
```

## Usage Examples

### Example 1: Simple Request
```
Create a UI/UX guide for an NFT marketplace
```

### Example 2: With Context
```
I'm building a DAO voting platform where token holders can create 
proposals and vote on them. The voting is token-weighted. Can you 
create a comprehensive UI/UX design guide?
```

### Example 3: With Documentation
```
[Upload your system architecture document]

Create a UI/UX guide for this zero-knowledge proof application. 
Focus on privacy-first design and explaining ZK concepts to users.
```

### Example 4: Specific Focus
```
Generate a UI/UX guide for a multi-sig wallet with extra detail 
on accessibility and error handling
```

## What Happens Next

1. **Analysis**: Claude reads your request and any uploaded documents
2. **Skill Activation**: The uiux-guide skill is invoked
3. **Preparation**: Claude reads the docx skill for document generation best practices
4. **Generation**: A comprehensive guide is created with all sections
5. **Output**: You receive a professional .docx file

## Expected Output

You'll get a Word document named something like:
- `NFT_Marketplace_UIUX_Guide.docx`
- `DAO_Voting_Platform_UIUX_Guide.docx`
- `ZKLang_Fluency_Verifier_UIUX_Guide.docx`

The document will include:
- Title page with project name
- Table of contents
- 9 comprehensive sections
- Professional formatting with tables
- Detailed specifications
- Ready for team use

## Tips for Best Results

### Provide Context
The more information you provide, the better the guide:
- What does your application do?
- Who are the users?
- What blockchain/network are you using?
- Any unique technical features (ZK proofs, multi-sig, etc.)?
- Existing brand guidelines?

### Upload Documentation
If you have:
- System architecture documents
- Technical specifications
- User stories
- Existing wireframes or mockups

Upload them! The skill will analyze and incorporate this information.

### Be Specific About Focus Areas
If you want extra detail on certain aspects:
- "with emphasis on mobile experience"
- "focusing on accessibility"
- "detailed error handling section"
- "include advanced technical mode"

### Iterate
You can refine the output:
```
Can you add more detail to the wallet connection flow?
Can you include examples of error messages?
Can you expand the component specifications section?
```

## Testing the Skill

### Run Evaluations

The skill includes 5 test cases. To run them:

```bash
# Using the skill-creator
Use skill-creator to run evals on uiux-guide-skill
```

### Test Cases

1. **eval-0**: NFT Marketplace
2. **eval-1**: DAO Voting Platform  
3. **eval-2**: ZK Proof Application (with sample file)
4. **eval-3**: Multi-sig Wallet
5. **eval-4**: Decentralized Exchange

### Manual Testing

Try these test prompts:
```
Create a UI/UX guide for a simple token swap interface
Generate design docs for a blockchain-based voting app
I need UX documentation for an NFT minting platform
```

## Troubleshooting

### Skill Not Activating?
- Check the skill is in the correct directory
- Use trigger phrases: "create UI/UX guide", "design documentation"
- Mention "blockchain" or "web3" to provide context

### Output Quality Issues?
- Provide more project details
- Upload documentation if available
- Specify which sections need more depth
- Ask Claude to iterate on specific sections

### Document Formatting Issues?
- The skill uses the docx skill for proper formatting
- If tables look wrong, it may be a docx-js version issue
- The skill uses DXA units (not percentages) for consistency

## Advanced Usage

### Customize for Your Project

You can ask for variations:
```
Create this guide but use our brand colors: #FF6B6B and #4ECDC4
Focus on desktop-first design instead of mobile-first
Include a section on our specific authentication flow
Add details about our custom wallet integration
```

### Extract Specific Sections

If you only need parts of a guide:
```
Just create the component library section for this dApp
Generate only the error handling guidelines
Create user journey documentation for the wallet flow
```

### Multiple Projects

Generate guides for related projects:
```
Create separate guides for:
1. Our main DEX interface
2. Our liquidity pool management dashboard  
3. Our governance voting portal
```

## Integration with Development

The generated guides are designed to be:
- **Developer-friendly**: Specific measurements, clear specifications
- **Designer-ready**: Component libraries, visual hierarchies
- **Stakeholder-approved**: Professional formatting, comprehensive coverage
- **Maintainable**: Version tracking, modular sections

Use them for:
- Design handoff to development teams
- Product requirement documentation
- Design system foundations
- User testing preparation
- Stakeholder presentations

## Support & Feedback

### Getting Help
1. Review the SKILL.md file for detailed capabilities
2. Check README.md for examples
3. Look at evaluation cases for patterns
4. Ask Claude to explain specific sections

### Providing Feedback
If the skill could be improved:
- Note which sections need more detail
- Suggest additional web3 patterns to cover
- Report any formatting inconsistencies
- Share successful use cases

## Version Information

**Current Version**: 1.0  
**Last Updated**: 2024  
**Requires**: Claude with computer use, docx skill access

## Next Steps

Ready to create your first UI/UX guide?

1. Think about your blockchain application
2. Gather any relevant documentation
3. Ask Claude: "Create a UI/UX guide for [your app]"
4. Review the generated guide
5. Iterate and refine as needed
6. Share with your team!

---

**Happy designing! 🎨✨**
