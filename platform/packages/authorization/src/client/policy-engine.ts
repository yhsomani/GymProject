/**
 * Policy Engine Client
 * 
 * Abstracts policy evaluation logic for Casbin/OpenFGA integration.
 * This is a stub implementation that should be connected to actual policy engine.
 */

import { AuthorizationRequest, AuthorizationResult, Subject, Resource, Policy, Role } from '../model/types';
import { DEFAULT_POLICIES, DEFAULT_ROLES } from '../policies';

export class PolicyEngineClient {
  private policies: Policy[] = DEFAULT_POLICIES;
  private roles: Role[] = DEFAULT_ROLES;

  /**
   * Evaluate whether a subject can perform an action on a resource
   */
  async evaluate(request: AuthorizationRequest): Promise<AuthorizationResult> {
    const { subject, action, resource, context } = request;

    // Get all permissions for the subject based on roles
    const permissions = this.getAllPermissions(subject);

    // Check for explicit deny first
    const denyResult = await this.checkPolicies(
      subject,
      action,
      resource,
      'deny',
      context,
    );

    if (denyResult.allowed) {
      return { allowed: false, reason: 'Explicit deny policy matched' };
    }

    // Check for allow
    const allowResult = await this.checkPolicies(
      subject,
      action,
      resource,
      'allow',
      context,
    );

    return allowResult;
  }

  private getAllPermissions(subject: Subject): string[] {
    const permissions = new Set<string>();
    const visitedRoles = new Set<string>();

    const collectPermissions = (roleId: string) => {
      if (visitedRoles.has(roleId)) return;
      visitedRoles.add(roleId);

      const role = this.roles.find((r) => r.id === roleId);
      if (!role) return;

      role.permissions.forEach((p) => permissions.add(p));

      if (role.inheritedRoles) {
        role.inheritedRoles.forEach(collectPermissions);
      }
    };

    subject.roles.forEach(collectPermissions);

    return Array.from(permissions);
  }

  private async checkPolicies(
    subject: Subject,
    action: string,
    resource: Resource,
    effect: 'allow' | 'deny',
    context?: Record<string, unknown>,
  ): Promise<AuthorizationResult> {
    const matchedPolicies: string[] = [];

    for (const policy of this.policies.filter((p) => p.effect === effect)) {
      if (this.matchesPolicy(subject, action, resource, policy, context)) {
        matchedPolicies.push(policy.id);
      }
    }

    if (matchedPolicies.length > 0) {
      return {
        allowed: true,
        matchedPolicies,
      };
    }

    return { allowed: false };
  }

  private matchesPolicy(
    subject: Subject,
    action: string,
    resource: Resource,
    policy: Policy,
    context?: Record<string, unknown>,
  ): boolean {
    // Check subject match
    const subjectMatches = policy.subjects.some(
      (s) => s === '*' || s === subject.type || subject.roles.includes(s),
    );

    if (!subjectMatches) return false;

    // Check action match
    const actionMatches = policy.actions.some(
      (a) => a === '*' || a === action || action.startsWith(a + ':'),
    );

    if (!actionMatches) return false;

    // Check resource match
    const resourceMatches = policy.resources.some((r) => {
      if (r === '*') return true;
      const [resourceType, actionScope, ownership] = r.split(':');
      
      const typeMatch = resourceType === '*' || resourceType === resource.type;
      const tenantMatch = resource.tenantId === subject.attributes['tenantId'] as string;
      const ownerMatch = !ownership || ownership === 'own' ? resource.owner === subject.id : true;

      return typeMatch && tenantMatch && ownerMatch;
    });

    if (!resourceMatches) return false;

    // Check conditions
    if (policy.conditions && policy.conditions.length > 0) {
      return policy.conditions.every((condition) =>
        this.evaluateCondition(condition, subject, resource, context),
      );
    }

    return true;
  }

  private evaluateCondition(
    condition: { attribute: string; operator: string; value: unknown },
    subject: Subject,
    resource: Resource,
    context?: Record<string, unknown>,
  ): boolean {
    const { attribute, operator, value } = condition;
    
    // Resolve attribute value from subject, resource, or context
    let actualValue: unknown;
    
    if (attribute.startsWith('subject.')) {
      const key = attribute.replace('subject.', '');
      actualValue = subject.attributes[key];
    } else if (attribute.startsWith('resource.')) {
      const key = attribute.replace('resource.', '');
      actualValue = resource.attributes[key];
    } else if (attribute.startsWith('context.')) {
      const key = attribute.replace('context.', '');
      actualValue = context?.[key];
    } else {
      return false;
    }

    // Evaluate operator
    switch (operator) {
      case 'eq':
        return actualValue === value;
      case 'neq':
        return actualValue !== value;
      case 'gt':
        return (actualValue as number) > (value as number);
      case 'lt':
        return (actualValue as number) < (value as number);
      case 'gte':
        return (actualValue as number) >= (value as number);
      case 'lte':
        return (actualValue as number) <= (value as number);
      case 'in':
        return (value as unknown[]).includes(actualValue);
      case 'contains':
        return String(actualValue).includes(String(value));
      case 'startsWith':
        return String(actualValue).startsWith(String(value));
      case 'endsWith':
        return String(actualValue).endsWith(String(value));
      default:
        return false;
    }
  }

  /**
   * Add a new policy dynamically
   */
  addPolicy(policy: Policy): void {
    this.policies.push(policy);
  }

  /**
   * Remove a policy by ID
   */
  removePolicy(policyId: string): void {
    this.policies = this.policies.filter((p) => p.id !== policyId);
  }

  /**
   * Add a new role
   */
  addRole(role: Role): void {
    this.roles.push(role);
  }

  /**
   * Get all policies
   */
  getPolicies(): Policy[] {
    return [...this.policies];
  }

  /**
   * Get all roles
   */
  getRoles(): Role[] {
    return [...this.roles];
  }
}
