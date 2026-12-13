import ResumeView, { ResumeCopy } from "@/components/views/ResumeView";

export const metadata = {
  title: "Currículo | Higor Monteiro",
  description:
    "Currículo de Senior DevOps e Platform Engineer com foco em arquitetura AWS, EKS, Terraform, GitLab CI/CD e networking cloud."
};

const copy: ResumeCopy = {
  title: "Currículo",
  metrics: [
    { label: "experiência", value: "15+ anos", detail: "~7 em plataformas cloud" },
    { label: "clientes nos EUA", value: "4", detail: "governo · bancos de sangue · estoque · geolocalização" },
    { label: "usuários atendidos", value: "16M+", detail: "plataforma bancária regulada" },
    { label: "certificações", value: "7", detail: "AWS ×4 · GCP · Anthropic · GitLab" }
  ],
  timelineTitle: "linha do tempo",
  legend: { work: "cargo", study: "formação" },
  current: "atual",
  units: { y: "a", m: "m" },
  certStatus: { active: "ativa", expires: "vence", expired: "expirada" },
  summaryBody:
    "Senior DevOps e Platform Engineer com 15+ anos em infraestrutura, incluindo cerca de 7 anos em plataformas cloud, com foco em plataformas AWS multi-conta, networking híbrido, Kubernetes (Amazon EKS), Infrastructure as Code e Site Reliability Engineering. Atuação hands-on em arquitetura e produção para 4 clientes dos EUA, entre governo e SaaS (bancos de sangue, gestão de estoque, geolocalização), e anteriormente em um dos maiores bancos digitais do Brasil (16M+ usuários). Padronizei CI/CD levando times de 1 deploy por semana para 2–6 por dia.",
  download: "Baixar PDF",
  contact: "Contato",
  certsTitle: "Certificações",
  certs: [
    "Anthropic Claude Certified Architect – Foundations (Dec 2026 - Dec 2027)",
    "AWS Certified Advanced Networking – Specialty (Jun 2025 - Jun 2028)",
    "AWS Certified DevOps Engineer – Professional (Aug 2024 - Aug 2027)",
    "AWS Certified Developer – Associate (Oct 2023 - Aug 2027)",
    "AWS Certified Cloud Practitioner (Jun 2020 - Aug 2027)",
    "GCP Professional Cloud Developer (Sep 2025 - Sep 2027)",
    "GitLab Certified Associate (Sep 2021)",
    "GCP Professional Cloud Architect (Jun 2024 - Jun 2026)",
    "Certified SAFe® 6 Practitioner (Nov 2024 - Nov 2025)",
    "AWS Certified SysOps Administrator – Associate (Aug 2021 - Aug 2024)"
  ],
  educationTitle: "Formação",
  education: [
    { degree: "Mestrado em Big Data e Data Intelligence", school: "INSA Barcelona", period: "2019 - 2020" },
    { degree: "Bacharelado em Infraestrutura e Redes de Computadores", school: "Senac RS", period: "2013 - 2017" }
  ],
  languagesTitle: "Idiomas",
  languages: ["Inglês: Fluente", "Português: Nativo", "Espanhol: Avançado"],
  recentTitle: "Experiência Recente em Plataforma e Cloud",
  earlierTitle: "Liderança Anterior em Infraestrutura",
  recentRoles: [
    {
      title: "Senior DevOps Engineer",
      company: "BairesDev",
      period: "Mar 2023 - Presente",
      items: [
        "Desenhei networking AWS híbrido sobre Direct Connect e Transit Gateway, com uma VPC centralizada de endpoints PrivateLink e Route 53 Resolver para conectividade com parceiros.",
        "Construí ambientes AWS multi-conta com módulos Terraform reutilizáveis em dezenas de contas, habilitando provisionamento self-service.",
        "Liderei um time de engenheiros entregando infraestrutura cloud para um cliente do governo americano em ambiente regulado e de alta segurança.",
        "Padronizei GitLab CI/CD entre times de engenharia: de 1 deploy/semana para 2–6/dia (10–30x).",
        "Liderei a migração de monolito para microsserviços em Amazon EKS e ECS, e sou responsável pela produção com práticas de SRE: observabilidade, incident response e post-mortems."
      ]
    },
    {
      title: "DevOps Engineer",
      company: "BairesDev",
      period: "Feb 2022 - Mar 2023",
      items: [
        "Implementei deploys GitOps no Amazon EKS com Argo CD e módulos Terraform reutilizáveis.",
        "Liderei um time DevOps para um cliente americano de alta segurança (mai–jul 2022), padronizando provisionamento com Terraform e Ansible em Windows e Linux.",
        "Construí pipelines GitLab CI e AWS CodePipeline automatizando build, teste e deploy.",
        "Uso Claude Code diariamente para criação e refatoração de módulos Terraform, design de arquitetura AWS, desenvolvimento de pipelines GitLab CI/CD e troubleshooting em produção.",
        "Operei clusters RDS e Aurora (PostgreSQL/MySQL) altamente disponíveis com failover automático Multi-AZ."
      ]
    },
    {
      title: "SRE Analyst",
      company: "Banco Inter",
      period: "Sep 2021 - Feb 2022",
      items: [
        "Operei AWS em produção para um dos maiores bancos digitais do Brasil (16M+ usuários), cobrindo VPC, EKS, ECS, API Gateway, RDS, Lambda e MSK.",
        "Construí pipelines GitLab com análise de qualidade de código e segurança integradas para um SDLC regulado.",
        "Implementei monitoramento, logging e alertas que reduziram o trabalho manual do plantão."
      ]
    },
    {
      title: "Cloud Architect",
      company: "KXC Tecnologia",
      period: "Jun 2020 - Sep 2021",
      items: [
        "Arquitetei soluções AWS com Terraform e ferramentas AWS de CI/CD (CodePipeline, CodeDeploy) para clientes corporativos de um grande AWS Partner no Brasil.",
        "Automatizei deploys com AWS CodePipeline, GitHub e GitLab, substituindo releases manuais.",
        "Liderei migrações em larga escala de workloads legados para a AWS."
      ]
    }
  ],
  earlierRoles: [
    {
      title: "Technical Lead",
      company: "Gtek Soluções Tecnológicas",
      period: "Sep 2017 - Jun 2019",
      items: [
        "Liderei um time técnico, responsável por gestão de incidentes e projetos de virtualização on-premises.",
        "Arquitetei e entreguei projetos de infraestrutura de rede para clientes corporativos."
      ]
    },
    {
      title: "Technical Lead",
      company: "Intranetworks",
      period: "Sep 2014 - Aug 2017",
      items: [
        "Promovido de Analista de TI a Technical Lead em menos de um ano; liderei o time e a gestão de incidentes.",
        "Desenhei e entreguei projetos de infraestrutura de data center, rede e virtualização."
      ]
    }
  ]
};

export default function ResumePage() {
  return <ResumeView lang="pt-br" copy={copy} />;
}
