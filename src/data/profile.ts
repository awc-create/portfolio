// src/data/profile.ts
// Experience, skills and education. Used by /about and mirrored in the CV PDF.

export const CV_PATH = "/files/Adnan-Said-CV.pdf";

export type Role = {
  title: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "AWS Engineer",
    org: "IASME",
    period: "Mar 2026 – present",
    points: [
      "Build the IASME Assessment Platform, a multi-tenant, serverless AWS product behind Cyber Essentials assessments: React, TypeScript, API Gateway, Cognito and Aurora PostgreSQL, with Terraform underneath",
      "Leading the design of the platform's audit logging: event categories and storage options (DynamoDB, S3 and Athena) weighed against NCSC-aligned retention",
      "Reviewed the Central Data Platform's Terraform, OIDC deploy roles and Route 53 Resolver DNS, and standardised GitHub Actions conventions",
      "Replaced ad hoc per-account access with one documented multi-profile AWS SSO setup for the team",
      "Wrote a five-phase Terraform and AWS learning path with a sandbox and cost guardrails, plus an internal learning hub",
    ],
  },
  {
    title: "SRE / DevOps Engineer",
    org: "BT, Platform Team",
    period: "2023 – Mar 2025",
    points: [
      "Led API Gateway and Lambda updates and architected infrastructure with Pulumi (TypeScript), CDK and CloudFormation",
      "Built reusable AWS templates (Lambda, Step Functions, SQS, SNS, DynamoDB) that cut deployment time by 50%",
      "Designed and scaled GitLab CI/CD, lifting release velocity by 60%, and built BT's first GitLab CI ECR image-scan pipeline",
      "Brought Dynatrace and CloudWatch into central dashboards across multi-account AWS",
      "Mentored interns and presented team needs in senior-leadership calls",
    ],
  },
  {
    title: "Junior DevOps Engineer",
    org: "BT",
    period: "2021 – 2023",
    points: [
      "Delivered nearly all Equinix edge deployments with Terraform and GitLab CI/CD, from config to rollout",
      "Built EC2, Lambda and API Gateway designs later adopted as reference models",
      "Owned CloudWatch metrics, logs and alarms after an overspend and credential-leak incident",
      "Wrote React tooling so teams could manage infrastructure from dashboards",
    ],
  },
  {
    title: "Founder and Software Engineer",
    org: "Adaptive Workflow Consultancy",
    period: "2020 – present",
    points: [
      "Design, build and host websites and web apps for small businesses, charities and professionals",
      "Run the shared Hetzner platform and GitHub Actions pipeline behind every custom client site",
      "Shopify, WordPress and integration work, including order and inventory syncs with accounting systems",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Cloud", items: ["AWS (Lambda, API Gateway, Cognito, Aurora, DynamoDB, Step Functions, SQS, SNS, IAM, CloudWatch)", "Hetzner", "DigitalOcean"] },
  { group: "Infrastructure as code", items: ["Terraform", "Pulumi (TypeScript)", "AWS CDK", "CloudFormation", "Ansible"] },
  { group: "CI/CD", items: ["GitHub Actions (OIDC)", "GitLab CI", "Jenkins"] },
  { group: "Containers and runtime", items: ["Docker", "Kubernetes (EKS)", "Traefik", "Linux"] },
  { group: "Application", items: ["TypeScript", "Next.js", "React", "Node.js", "Python", "Prisma", "PostgreSQL"] },
  { group: "Observability and testing", items: ["CloudWatch", "Dynatrace", "Grafana", "Jest", "Cucumber"] },
  { group: "Platforms", items: ["Shopify", "WordPress", "Squarespace", "Wix"] },
];

export const education = [
  { title: "MSc Computer Science", org: "Aston University", period: "2019 – 2022" },
  { title: "Exchange study", org: "Technical University of Munich", period: "2017 – 2018" },
  { title: "BEng Mechanical Engineering", org: "Aston University", period: "2015 – 2019" },
];

export const learning = [
  "AWS Solutions Architect and DevOps Engineer Professional (in progress)",
  "Chartered Engineer (CEng)",
];

export const socials = {
  email: "adaptiveworkflowconsultancy@gmail.com",
  linkedin: "https://www.linkedin.com/in/adnan-said-fullstack-eng",
  github: "https://github.com/awc-create",
  instagram: "https://www.instagram.com/awc_adaptiveworks/",
  tiktok: "https://www.tiktok.com/@adaptiveworkflow",
};
