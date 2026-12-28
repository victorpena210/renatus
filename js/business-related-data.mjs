/** Contextual reading paths shared by the static industry and tool pages. */
export const RELATED_RESOURCES = {
  'web-design-mediators': {
    title: 'Plan the complete mediation journey',
    links: [
      ['multi-party-mediation-payment-workflow', 'Multi-party mediation payment and Zoom workflow', 'Follow the intake, scheduling, automatic Stripe payment requests, and Zoom access in the TexMediator implementation.'],
      ['client-portal-development', 'Client portal development', 'Scope authenticated access when clients need documents, approvals, or private status information.'],
      ['web-design-law-firms', 'Websites and intake for law firms', 'Explore the related intake questions when the website serves a legal practice.']
    ]
  },
  'web-design-insurance-agencies': {
    title: 'Connect the agency website to the next conversation',
    links: [
      ['website-lead-check', 'Website Lead Check', 'Review the path from a coverage question to a useful inquiry and follow-up.'],
      ['website-project-planner', 'Website Project Planner', 'Define the pages, content, integrations, and ongoing responsibilities for an agency website.'],
      ['ai-receptionist-san-antonio', 'AI receptionist pilot', 'Answer routine calls in English and Spanish and collect inquiry details for your team to follow up.']
    ]
  },
  'web-design-law-firms': {
    title: 'Plan intake and client access separately',
    links: [
      ['web-design-mediators', 'Website workflows for mediators', 'Explore appointment selection, multi-party intake, and payment handoffs for a mediation practice.'],
      ['client-portal-development', 'Client portal development', 'Define access and document workflows beyond the public inquiry form.']
    ]
  },
  'web-design-contractors': {
    title: 'From the estimate request to a defined project',
    links: [
      ['website-lead-check', 'Website Lead Check', 'Review whether customers can find the right service and submit an estimate request.'],
      ['website-project-planner', 'Website Project Planner', 'Plan service pages, project photos, inquiry routing, and maintenance before a build.'],
      ['how-to-explain-your-business-process-to-a-developer', 'Explain your business process to a developer', 'Describe how estimates are assigned and which exceptions need a person’s decision.'],
      ['ai-receptionist-san-antonio', 'AI receptionist pilot', 'Capture the job, service location, and callback details when you cannot answer the phone.']
    ]
  },
  'web-design-trucking-companies': {
    title: 'Separate the public website from operations',
    links: [
      ['custom-software-transportation', 'Custom transportation software', 'Explore scheduling, coverage, imports, and operational status as a separate software scope.'],
      ['website-project-planner', 'Website Project Planner', 'Define customer and recruiting journeys before choosing website features.']
    ]
  },
  'custom-software-transportation': {
    title: 'Turn transportation rules into a workable scope',
    links: [
      ['employee-scheduling-software-development', 'Employee scheduling software development', 'Define availability, required coverage, overlapping needs, and manager overrides.'],
      ['how-to-explain-your-business-process-to-a-developer', 'Explain your business process to a developer', 'Use the shuttle opening-hours example to make rules and exceptions concrete.'],
      ['web-design-trucking-companies', 'Websites for trucking businesses', 'Plan the customer and recruiting journeys alongside a separately scoped operations system.']
    ]
  },
  'employee-scheduling-software-development': {
    title: 'See scheduling rules in their operating context',
    links: [
      ['custom-software-transportation', 'Custom transportation software', 'Connect employee availability with transportation demand and rider communication.'],
      ['how-to-explain-your-business-process-to-a-developer', 'Explain your business process to a developer', 'Bring normal cases, exceptions, and unresolved situations to a scheduling discussion.']
    ]
  },
  'client-portal-development': {
    title: 'Start with the handoff a portal would improve',
    links: [
      ['web-design-mediators', 'Website workflows for mediators', 'Separate public booking from any proposed private client-access workflow.'],
      ['web-design-law-firms', 'Websites and intake for law firms', 'Distinguish a first inquiry from authenticated client access.'],
      ['multi-party-mediation-payment-workflow', 'Multi-party mediation payment and Zoom workflow', 'See a focused integration that connects existing systems without requiring a new portal.']
    ]
  },
  'website-lead-check': {
    title: 'Apply the inquiry journey to your business',
    links: [
      ['web-design-insurance-agencies', 'Websites for insurance agencies', 'Organize coverage information and route the first inquiry to the right person.'],
      ['web-design-law-firms', 'Websites and intake for law firms', 'Make practice information clear and define who reviews each inquiry.'],
      ['web-design-contractors', 'Websites for contractors', 'Connect service information and real project examples to a useful estimate request.']
    ]
  },
  'website-project-planner': {
    title: 'Give your website plan an industry context',
    links: [
      ['web-design-insurance-agencies', 'Websites for insurance agencies', 'Scope approved coverage content, inquiry forms, and any separate quoting integration.'],
      ['web-design-contractors', 'Websites for contractors', 'Plan service pages, project examples, and an estimate-request workflow.'],
      ['web-design-trucking-companies', 'Websites for trucking businesses', 'Separate customer inquiries, recruiting, and operational information.']
    ]
  }
};
