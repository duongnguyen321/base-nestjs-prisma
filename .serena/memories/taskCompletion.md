# Task Completion Guidelines - Base NestJS Prisma

## Mandatory Steps After Code Changes

### 1. Code Quality Validation
**Always run these commands before considering a task complete:**

```bash
# Linting and formatting
bun run lint                 # Fix ESLint issues automatically
bun run format              # Apply Prettier formatting

# Type checking (when available)
bun run typecheck           # Verify TypeScript compilation
```

### 2. Database Schema Validation
**If database schema was modified:**

```bash
# Regenerate Prisma client
bun prisma generate

# Push changes to development database
bun prisma db push

# Create migration if schema is finalized
bun prisma migrate dev --name "descriptive-migration-name"
```

### 3. Build Verification
**Ensure the application builds successfully:**

```bash
bun run build              # Verify production build works
```

### 4. Functional Testing
**Manual testing requirements:**

1. **Start the application**: `bun run dev`
2. **Test API endpoints**: Visit `http://localhost:3001/docs`
3. **Verify Swagger documentation**: Ensure new endpoints are documented
4. **Test authentication**: If auth-related changes were made
5. **Check error handling**: Verify proper error responses

### 5. Environment Configuration
**If new environment variables were added:**

1. **Update `.env.example`** with new variables and descriptions
2. **Verify environment validation** in the application
3. **Document configuration** in relevant files

## Pre-Commit Checklist

### Code Review Self-Check
- [ ] **No console.log statements** in production code
- [ ] **Proper error handling** implemented
- [ ] **Input validation** on all endpoints
- [ ] **Authentication/authorization** applied where needed
- [ ] **Swagger documentation** updated
- [ ] **Type safety** maintained throughout

### Security Validation
- [ ] **No hardcoded secrets** or sensitive data
- [ ] **Proper input sanitization**
- [ ] **SQL injection prevention** (Prisma handles this)
- [ ] **XSS protection** in place
- [ ] **CORS configuration** appropriate

### Performance Considerations
- [ ] **Database queries optimized** (avoid N+1 problems)
- [ ] **Proper indexing** considered for new fields
- [ ] **Caching strategy** implemented where appropriate
- [ ] **File upload limits** respected

## Version Control Best Practices

### Commit Message Format
```
type(scope): description

- feat(auth): add OAuth2 Google integration
- fix(user): resolve email validation issue
- docs(api): update Swagger documentation
- refactor(database): optimize user queries
```

### Branch Management
```bash
# Feature development
git checkout -b feature/oauth-integration
git commit -m "feat(auth): add OAuth2 Google integration"
git push origin feature/oauth-integration

# Bug fixes
git checkout -b fix/email-validation
git commit -m "fix(user): resolve email validation issue"
```

## Deployment Readiness

### Environment Preparation
1. **Production environment variables** configured
2. **Database migrations** applied to staging/production
3. **SSL certificates** in place
4. **Monitoring and logging** configured

### Performance Monitoring
1. **Response times** measured
2. **Memory usage** monitored
3. **Database query performance** analyzed
4. **Error rates** tracked

## Documentation Updates

### API Documentation
- **Swagger/OpenAPI** specifications updated
- **Response schemas** accurately defined
- **Error responses** documented
- **Authentication requirements** specified

### Code Documentation
- **Complex business logic** commented
- **Configuration options** documented
- **Environment variables** described in `.env.example`
- **README.md** updated with new features or setup requirements

## Testing Requirements

### Manual Testing Scenarios
1. **Happy path testing**: All normal operations work
2. **Error path testing**: Proper error handling
3. **Edge case testing**: Boundary conditions
4. **Security testing**: Authentication and authorization
5. **Performance testing**: Response times within acceptable limits

### Automated Testing (Future)
- **Unit tests** for service logic
- **Integration tests** for API endpoints
- **E2E tests** for critical user flows

## Rollback Preparedness

### Backup Strategy
- **Database migrations** are reversible
- **Configuration changes** documented
- **Rollback procedures** defined

### Monitoring Setup
- **Health checks** implemented
- **Error logging** configured
- **Alert thresholds** set

## Sign-off Criteria

**A task is considered complete only when:**

1. ✅ All code quality checks pass
2. ✅ Application builds successfully
3. ✅ Manual testing confirms functionality
4. ✅ Documentation is updated
5. ✅ Security considerations addressed
6. ✅ Performance impact evaluated
7. ✅ Rollback plan in place

**Final verification command sequence:**
```bash
bun run lint && bun run format && bun run build && echo "✅ Task completion checks passed"
```