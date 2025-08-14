
# Pull Request

## 📋 Description

**Summary**
Brief description of what this PR accomplishes.

**Related Issue(s)**
Closes #(issue number)
Fixes #(issue number)
Related to #(issue number)

## 🔄 Type of Change

- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📚 Documentation update
- [ ] 🎨 Style/UI changes
- [ ] ♻️ Code refactoring
- [ ] ⚡ Performance improvement
- [ ] 🧪 Test changes
- [ ] 🔧 Build/CI changes

## 🧪 Testing

**Test Plan**
Describe how you tested these changes:

- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing performed
- [ ] Tested in development environment
- [ ] Tested in production-like environment

**Test Coverage**
- [ ] All new code is covered by tests
- [ ] Existing tests still pass
- [ ] No decrease in overall test coverage

**Manual Testing Steps**
1. Step 1
2. Step 2
3. Step 3

## 📸 Screenshots/Videos

**Before:**
[Add screenshots/videos of the before state]

**After:**
[Add screenshots/videos of the after state]

## 🔄 Changes Made

### Frontend Changes
- [ ] Component modifications
- [ ] New components added
- [ ] Styling updates
- [ ] Route changes
- [ ] State management updates

### Backend Changes
- [ ] API endpoint modifications
- [ ] New API endpoints
- [ ] Database schema changes
- [ ] Middleware updates
- [ ] Authentication/authorization changes

### Database Changes
- [ ] New tables/columns
- [ ] Schema modifications
- [ ] Migration scripts included
- [ ] Seed data updates

## 📋 Checklist

### Code Quality
- [ ] Code follows project style guidelines
- [ ] Self-review of code completed
- [ ] Code is properly commented
- [ ] No console.log statements left in production code
- [ ] TypeScript types are properly defined
- [ ] Error handling is implemented

### Documentation
- [ ] Code changes are documented
- [ ] README updated if needed
- [ ] API documentation updated if needed
- [ ] Component documentation updated if needed

### Testing
- [ ] Tests have been added/updated
- [ ] All tests pass locally
- [ ] Manual testing completed
- [ ] Cross-browser testing (if UI changes)
- [ ] Mobile responsiveness tested (if UI changes)

### Security
- [ ] No sensitive information exposed
- [ ] Authentication/authorization considered
- [ ] Input validation implemented
- [ ] SQL injection prevention considered
- [ ] XSS prevention considered

### Performance
- [ ] Bundle size impact considered
- [ ] Database query optimization considered
- [ ] Caching strategy considered
- [ ] Performance impact measured

## 🚀 Deployment

**Deployment Notes**
Any special considerations for deployment:

- [ ] Requires database migration
- [ ] Requires environment variable updates
- [ ] Requires dependency updates
- [ ] Requires configuration changes
- [ ] Safe to deploy immediately
- [ ] Requires coordinated deployment

**Environment Variables**
List any new environment variables needed:
- `NEW_VAR_NAME`: Description of what it does

**Migration Commands**
List any commands that need to be run:
```bash
npm run db:push
```

## 🔍 Code Review Focus Areas

Please pay special attention to:

- [ ] Performance implications
- [ ] Security considerations
- [ ] Error handling
- [ ] Edge cases
- [ ] Browser compatibility
- [ ] Mobile responsiveness
- [ ] Accessibility
- [ ] Type safety

## 📝 Additional Notes

**Breaking Changes**
Describe any breaking changes and migration steps:

**Future Considerations**
Any follow-up work or considerations for future PRs:

**Dependencies**
List any new dependencies added and why they were chosen:

## 🤝 Reviewer Guidelines

**How to Test This PR**
1. Checkout the branch: `git checkout feature/branch-name`
2. Install dependencies: `npm install`
3. Run the application: `npm run dev`
4. Navigate to [specific page/feature]
5. Test the functionality described above

**Specific Review Requests**
- Please review the database schema changes carefully
- Pay attention to the error handling in the new API endpoints
- Check the responsive design on mobile devices

---

**By submitting this PR, I confirm that:**
- [ ] I have read and followed the contributing guidelines
- [ ] My code follows the established patterns and conventions
- [ ] I have tested my changes thoroughly
- [ ] I am ready to address any feedback from reviewers
