---
title: What the lab costs
description: The monthly AWS cost of the lab with public prices, what the AWS Free plan covers, and how to keep the cost down.
lab: v0.1.0
sidebar:
  order: 3
---

The lab is designed to add **no cost beyond one running server**. This page shows that cost with AWS's public prices, so you can decide before you create anything.

## Goal

After this page, you know the monthly cost of the lab, what the AWS Free plan covers, and which choices keep the cost low.

:::caution[Prices change]
The prices below are AWS's public on-demand prices for **US East (Ohio)**, checked on **2026-12-21**. Always check the linked pricing pages, and set a budget alert before you start (see [below](#set-a-budget-alert)).
:::

## Monthly cost

A month is counted as 730 hours, which is how AWS estimates monthly prices.

| Item                              | Price                       | Lab usage | Per month    |
| --------------------------------- | --------------------------- | --------- | ------------ |
| EC2 `m7i-flex.large` (Linux)      | $0.09576 per hour           | 730 hours | **$69.90**   |
| EBS gp3 disk                      | $0.08 per GB-month          | 40 GB     | **$3.20**    |
| Public IPv4 address               | $0.005 per hour             | 730 hours | **$3.65**    |
| Data transfer out to the internet | First 100 GB per month free | A few GB  | **$0.00**    |
| **Total**                         |                             |           | **≈ $76.75** |

gp3 includes a baseline of 3,000 IOPS and 125 MB/s at no extra charge, which is enough for the lab.

The domain name is the only other cost. Its price depends on the registrar and the ending (`.com`, `.com.br` …); check your registrar, for example [registro.br](https://registro.br/) for Brazilian domains.

Sources: [EC2 on-demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/), [EBS pricing](https://aws.amazon.com/ebs/pricing/), [VPC pricing (public IPv4)](https://aws.amazon.com/vpc/pricing/).

## The AWS Free plan

New AWS accounts can choose the **Free plan**:

- **$100 in credits** when you sign up, and up to **$100 more** for trying selected services: up to $200 in total.
- It lasts **6 months** from the day you created the account, or until the credits are used up, whichever comes first.
- `m7i-flex.large`, the lab's instance type, is in the list of Free Tier eligible EC2 instance types.

**What this means for the lab:** at about $76.75 per month, $200 of credits last about **2.6 months** if the server runs all the time, not 6.

When the Free plan ends, AWS **suspends the account**. You have 90 days to upgrade to the Paid plan and get your resources back; after that, the account and its data are deleted. Back up your data before the credits run out.

The Free plan pages do not say exactly which charges the credits cover. Check **Billing → Credits** in the AWS console to see how your credits are used.

Sources: [AWS Free Tier](https://aws.amazon.com/free/), [Free Tier FAQs](https://aws.amazon.com/free/faqs/), [EC2 Free Tier usage](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-free-tier-usage.html).

## Why the lab costs this little

Each of these choices avoids a monthly charge:

| Avoided                     | Its price (Ohio)                                     | What the lab does instead                                                                                                                                         |
| --------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NAT Gateway                 | $0.045 per hour (≈ $32.85 per month) + $0.045 per GB | The server has a public address in a public subnet                                                                                                                |
| Load balancer               | Hourly charge plus usage                             | Traefik on the server, exposed with K3s ServiceLB                                                                                                                 |
| Managed Kubernetes (EKS)    | Hourly charge per cluster                            | K3s on the server                                                                                                                                                 |
| Managed database (RDS)      | Hourly charge plus storage                           | PostgreSQL in the cluster, with tested backups                                                                                                                    |
| S3 for files and backups    | Storage and request charges                          | MinIO in the cluster; backups copied encrypted to a workstation and a private repository                                                                          |
| Remote Terraform state (S3) | Storage and request charges                          | Local state, backed up encrypted ([ADR-0013](https://github.com/A1exsandro/cloud-native-lab/blob/v0.1.0/docs/adr/0013-local-terraform-state-encrypted-backup.md)) |
| Paid certificates           | Varies                                               | Free Let's Encrypt certificates through cert-manager                                                                                                              |

The tools are free and open source: K3s, Traefik, cert-manager, PostgreSQL, Keycloak, MinIO, the CNCF Distribution registry, Terraform and Ansible. The CI pipelines use GitHub Actions in public repositories and keyless signatures with Sigstore, both free.

**The trade-off:** every avoided service is something you run yourself. That is more work and less resilience, which is fine for a lab and a good way to learn what managed services do for you.

## Ways to pay less

- **Stop the server when you do not need it.** A stopped instance has no compute charge. The disk is still charged ($3.20 per month), and the public address is released, so the server gets a new address when it starts again. You must then update DNS and your administrator firewall rule.
- **Use a smaller instance for learning.** For example, `t3.small` (2 vCPU, 2 GiB) costs $0.0208 per hour, about $15.18 per month. The full lab uses about 2.5 GiB of memory, so it does not fit; a smaller instance works for the first chapters only.
- **Delete everything when you finish.** `terraform destroy` removes all AWS resources the lab created. Make sure your backups are off the server first.

## Set a budget alert

AWS Budgets can send you an email when your costs pass a limit. Monitoring a budget and receiving its notifications is free.

1. Open the [AWS Budgets console](https://console.aws.amazon.com/billing/home#/budgets).
2. Create a **cost budget** with a monthly amount, for example the total above.
3. Add an email alert at 80% of the actual cost.

Source: [AWS Budgets pricing](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/).

## Next

The first hands-on part, **AWS and Terraform**, is coming in the next version of the guide.
