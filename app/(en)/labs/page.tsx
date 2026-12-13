import LabsView, { LabsCopy } from "@/components/views/LabsView";
import { getRepoStats } from "@/lib/github";
import { ogImageUrl } from "@/lib/ogImage";

export const metadata = {
  title: "Infrastructure Labs | Higor Monteiro",
  description:
    "Infrastructure labs and reference implementations for AWS, Terraform, Kubernetes, CI/CD, Packer, and automation.",
  openGraph: {
    title: "Infrastructure Labs | Higor Monteiro",
    description:
      "Curated labs and reference implementations: AWS, Terraform, Kubernetes, CI/CD, Packer, and automation.",
    url: "https://hfmonteiro.dev/labs",
    siteName: "hfmonteiro.dev",
    type: "website",
    images: [ogImageUrl("en")]
  }
};

const copy: LabsCopy = {
  title: "Infrastructure Labs",
  intro:
    "Reference implementations across AWS, Terraform, Kubernetes, and CI/CD.",
  note:
    "Learning and architecture examples, not drop-in production modules.",
  catalogTitle: "catalog · repositories",
  tiles: { repos: "repositories", terraform: "repos in hcl", lastPush: "last push", lifecycle: "active / legacy" },
  catalog: {
    all: "all",
    columns: { repo: "repo", kind: "kind", language: "language", updated: "updated", lifecycle: "lifecycle" },
    lifecycle: { active: "active", legacy: "legacy" }
  },
  sections: [
    {
      title: "AWS Multi-Account Foundation",
      repo: "aws-tf-multi-acc",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/aws-tf-multi-acc" }],
      desc:
        "AWS Organizations foundation: account separation, shared networking, and cross-account roles.",
      kind: "terraform"
    },
    {
      title: "Production-Oriented EKS Environment",
      repo: "aws-tf-simple-eks",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/aws-tf-simple-eks" }],
      desc:
        "EKS with IRSA, External Secrets, Aurora MySQL, and VPC endpoints, plus Karpenter v1 and ArgoCD manifests.",
      kind: "kubernetes"
    },
    {
      title: "Reusable Infrastructure Modules",
      repo: "infra-modules",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/infra-modules" }],
      desc:
        "Reusable Terraform modules for EKS, VPC, RDS, DocumentDB, S3, and SQS.",
      kind: "terraform"
    },
    {
      title: "ECS/RDS Environment Lab",
      repo: "aws-tf-simple-ecs",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/aws-tf-simple-ecs" }],
      desc:
        "ECS application environment with RDS, ECR, SQS, and Secrets Manager.",
      kind: "terraform"
    },
    {
      title: "EC2 Terraform Labs",
      repo: "aws-tf-ec2-labs",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/aws-tf-ec2-labs" }],
      desc:
        "EC2 workloads from shared modules: Windows instances behind an ALB with RDS primary/replica (Terragrunt), Ansible Automation Platform, and a Chocolatey package server.",
      kind: "terraform"
    },
    {
      title: "Packer STIG Image Hardening",
      repo: "packer-{rhel,win}-stigs",
      links: [
        { label: "RHEL", href: "https://github.com/hf-monteiro/packer-rhel-stigs" },
        { label: "Windows", href: "https://github.com/hf-monteiro/packer-win-stigs" }
      ],
      desc:
        "DISA STIG-hardened RHEL 9 and Windows Server 2022 AMIs built with Packer and Ansible.",
      kind: "images"
    },
    {
      title: "GitLab CI/CD Examples",
      repo: "cicd-examples",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/cicd-examples" }],
      desc:
        "Single- and multi-environment GitLab CI/CD pipelines, including Terraform automation.",
      kind: "ci/cd",
      language: "YAML"
    },
    {
      title: "AWS Automation Scripts",
      repo: "aws-scripts",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/aws-scripts" }],
      desc:
        "Operational Python and Bash scripts for AWS accounts, ECS, IAM, and secrets.",
      kind: "scripts"
    },
    {
      title: "This Portfolio",
      repo: "hfmonteiro",
      links: [{ label: "View repo", href: "https://github.com/hf-monteiro/hfmonteiro" }],
      desc: "Static Next.js site with GitHub Actions checks (build, link check, Lighthouse) deployed to Cloudflare Pages.",
      kind: "web"
    }
  ]
};

export default async function LabsPage() {
  return <LabsView copy={copy} repos={await getRepoStats()} />;
}
