"""
cloud_devops.py
Courses for Cloud & Specialized DevOps track:
1. AWS Cloud Solutions Architecture (aws-cloud-computing)
2. Microsoft Azure Fundamentals & Services (azure-cloud-computing)
3. Google Cloud Platform (GCP) Architecture (google-cloud-platform)
4. Docker & Kubernetes Container Orchestration (docker-kubernetes)
"""

import json

def blocks(*items):
    return json.dumps(list(items))

def heading(t): return {"type": "heading", "content": t}
def text(t): return {"type": "text", "content": t}
def code(content, lang="python", output=None): return {"type": "code", "content": content, "language": lang, "output": output}
def tip(t): return {"type": "tip", "content": t}
def warn(t): return {"type": "warning", "content": t}
def lst(*items): return {"type": "list", "content": list(items)}
def example(t): return {"type": "example", "content": t}
def practice(q, a): return {"type": "practice", "content": f"{q}|||{a}"}

COURSES = [
    # ── 1. AWS Cloud Solutions Architecture ───────────────────────────────────
    {
        "slug": "aws-cloud-computing",
        "title": "AWS Cloud Solutions Architecture",
        "description": "Design resilient, scalable, and highly available architectures on Amazon Web Services: EC2, S3, IAM, AWS Lambda serverless functions, VPC networking, RDS, and DynamoDB.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "cloud",
        "skills_gained": ["AWS IAM Security & Least Privilege", "VPC Subnets & Routing Tables", "EC2 Auto-Scaling & ALB", "S3 Storage Classes & Lifecycle", "Serverless AWS Lambda", "DynamoDB NoSQL Design"],
        "prerequisites_text": "Familiarity with general cloud concepts and basic networking (IP, ports, DNS).",
        "modules": [
            {
                "number": 1,
                "title": "AWS Global Infrastructure, IAM Security & S3 Storage",
                "description": "Understand Regions, Availability Zones (AZs), Identity & Access Management (IAM) policies, roles, and Amazon S3 storage classes and encryption.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "AWS Regions, AZs, Least Privilege IAM & S3 Bucket Policies",
                        "minutes": 35,
                        "content": blocks(
                            heading("AWS Global Infrastructure & High Availability"),
                            text("Amazon Web Services (AWS) powers over 30% of global cloud workloads. Its infrastructure is partitioned into geographic Regions (e.g., us-east-1, eu-west-1), each containing multiple physically isolated, fault-tolerant data center clusters known as Availability Zones (AZs) connected by ultra-low-latency redundant fiber optics."),
                            lst("Regions vs Availability Zones: A Region contains 3 or more AZs. Deploying across multiple AZs protects workloads from power outages and natural disasters.",
                                "IAM (Identity and Access Management): Centralized authentication and authorization. Follow the Principle of Least Privilege: grant only the exact permissions needed.",
                                "IAM Roles vs Users: Users represent humans; Roles are assumed dynamically by AWS resources (EC2, Lambda) via temporary STS tokens without hardcoded credentials.",
                                "Amazon S3: Object storage with 99.999999999% (11 9's) durability. Includes Standard, Infrequent Access, and Glacier archival tiers."),
                            code("{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\", \"s3:PutObject\"],\n      \"Resource\": \"arn:aws:s3:::company-secure-storage/*\",\n      \"Condition\": {\n        \"Bool\": { \"aws:SecureTransport\": \"true\" }\n      }\n    }\n  ]\n}", "json", "IAM Policy enforces TLS encryption in transit and restricts access to specific S3 bucket objects"),
                            tip("Never attach root account credentials to services or store AWS access keys in Git repositories. Always assign IAM Roles to EC2 instances or Lambda functions."),
                            warn("Be aware of S3 public bucket vulnerabilities! Always enable S3 Block Public Access at the account level unless intentionally hosting a public website."),
                            example("Netflix runs its global video catalog and user account services across multiple AWS Regions, using Route 53 latency-based routing to direct traffic."),
                            practice("What is the difference between an IAM User and an IAM Role?", "An IAM User has permanent credentials (password/access key) representing a person. An IAM Role has no permanent credentials and is assumed dynamically by entities or AWS services using temporary security tokens.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary security benefit of using IAM Roles rather than IAM User access keys for EC2 instances?",
                        "options": ["IAM Roles issue short-lived temporary credentials automatically rotated by AWS, eliminating hardcoded secret keys", "IAM Roles cost zero dollars while users cost money", "IAM Roles prevent instances from restarting", "IAM Roles make Python run faster"],
                        "correct": 0,
                        "explanation": "IAM Roles use the AWS Security Token Service (STS) to issue temporary credentials that rotate automatically, removing the risk of compromised long-term access keys."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Virtual Private Cloud (VPC), EC2 & Application Load Balancing",
                "description": "Architect custom VPCs with public and private subnets, Internet Gateways, NAT Gateways, Security Groups, EC2 Auto Scaling Groups, and ALBs.",
                "hours": 7.5,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "VPC Subnet Architecture, Routing & Multi-AZ Auto Scaling",
                        "minutes": 35,
                        "content": blocks(
                            heading("Secure Networking with Amazon VPC"),
                            text("A Virtual Private Cloud (VPC) is your isolated private data center inside AWS. Enterprise architectures deploy multi-tier architectures: web traffic lands in public subnets with Internet Gateways; application servers and databases live in isolated private subnets with zero direct inbound internet access."),
                            lst("Public Subnet: Associated with a route table containing a route to an Internet Gateway (0.0.0.0/0 -> igw-xxx).",
                                "Private Subnet: Outbound internet access is routed through a managed NAT Gateway located in a public subnet; inbound internet access is completely blocked.",
                                "Security Groups vs Network ACLs: Security Groups are stateful firewalls at the instance ENI level; NACLs are stateless firewalls at the subnet boundary.",
                                "Application Load Balancer (ALB): Layer 7 load balancer routing HTTP/HTTPS traffic across EC2 instances in an Auto Scaling Group (ASG)."),
                            code("# AWS CLI: Deploy Multi-AZ Auto-Healing EC2 Launch Template\naws ec2 create-launch-template \\\n    --launch-template-name web-servers \\\n    --version-description v1 \\\n    --launch-template-data '{\n        \"ImageId\": \"ami-0c55b159cbfafe1f0\",\n        \"InstanceType\": \"t3.micro\",\n        \"SecurityGroupIds\": [\"sg-0123456789abcdef0\"],\n        \"UserData\": \"IyEvYmluL2Jhc2gKeXVtIHVwZGF0ZSAteQp5dW0gaW5zdGFsbCAteSBodHRwZApzeXN0ZW1jdGwgc3RhcnQgaHR0cGQK\"\n    }'", "bash", "Created launch template enabling automated scale-out under high CPU utilization"),
                            tip("Remember that Security Groups are stateful: if you allow inbound traffic on port 443, outbound response traffic is automatically allowed regardless of outbound rules."),
                            warn("Never place database instances (Amazon RDS) in public subnets! Always deploy databases across multi-AZ private subnets accessible only by application security groups."),
                            example("Airbnb routes web traffic through multi-AZ ALBs to auto-scaling EC2 clusters, dynamically scaling compute capacity up during morning booking surges and down at night."),
                            practice("Why does a private subnet require a NAT Gateway in a public subnet to access the internet?", "The private subnet has no direct Internet Gateway route. The NAT Gateway translates private IP requests to its own public Elastic IP, forwards to the internet, and returns responses safely.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the key difference between an AWS Security Group and a Network Access Control List (NACL)?",
                        "options": ["Security Groups are stateful and operate at the instance level; NACLs are stateless and operate at the subnet boundary", "Security Groups only work on Windows", "NACLs delete instances when traffic spikes", "Security Groups cannot block ports"],
                        "correct": 0,
                        "explanation": "Security Groups track connection state (inbound permission automatically permits response traffic) at the virtual network interface level, while NACLs evaluate inbound and outbound rules statelessly for the entire subnet."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Serverless AWS Lambda, API Gateway & DynamoDB NoSQL",
                "description": "Construct event-driven serverless architectures with AWS Lambda, Amazon API Gateway, DynamoDB single-table design, EventBridge, and SQS messaging.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Event-Driven Serverless Compute & DynamoDB Single-Table Design",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Serverless Architecture Paradigm"),
                            text("Serverless does not mean there are no servers; it means developers no longer provision, manage, patch, or scale physical or virtual machines. AWS Lambda runs stateless functions in response to events (HTTP requests, S3 file uploads, DynamoDB streams) and bills strictly per millisecond of compute time used."),
                            lst("AWS Lambda: Event-driven compute that auto-scales from zero to thousands of concurrent executions in seconds.",
                                "Amazon DynamoDB: Fully managed NoSQL key-value database delivering predictable single-digit millisecond latency at any scale.",
                                "Partition Key (PK) & Sort Key (SK): Composite primary keys enabling rich queries (begins_with, between) within a single partition.",
                                "Decoupled Queuing: Amazon SQS buffers bursty traffic spikes so downstream Lambda workers process messages without system crashes."),
                            code("import json\nimport boto3\nimport os\n\ndynamodb = boto3.resource('dynamodb')\ntable = dynamodb.Table(os.environ['TABLE_NAME'])\n\ndef lambda_handler(event, context):\n    # Extract payload from API Gateway event\n    body = json.loads(event.get('body', '{}'))\n    user_id = body.get('user_id')\n    \n    # Atomic single-digit ms write to DynamoDB\n    table.put_item(Item={\n        'PK': f'USER#{user_id}',\n        'SK': 'METADATA',\n        'email': body.get('email'),\n        'created_at': event['requestContext']['requestTime']\n    })\n    return {\n        'statusCode': 201,\n        'headers': {'Content-Type': 'application/json'},\n        'body': json.dumps({'message': 'User record saved successfully'})\n    }", "python", "Executed in 18ms; cost $0.0000002; zero idle infrastructure costs"),
                            tip("Enable DynamoDB Point-In-Time Recovery (PITR) in production environments to protect against accidental programmatic data deletions."),
                            warn("Beware of Lambda cold starts! Avoid importing massive heavy libraries inside serverless functions unless necessary, or use Provisioned Concurrency for latency-critical APIs."),
                            example("Amazon.com prime day checkout workflows process trillions of requests using DynamoDB and Lambda serverless architectures."),
                            practice("What is a 'Cold Start' in AWS Lambda?", "A cold start occurs when an invocation hits a newly spun-up container instance, causing initial latency while AWS downloads code, initializes the runtime, and runs global setup code.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary operational advantage of AWS Lambda serverless computing?",
                        "options": ["Zero server management, automatic horizontal scaling per event, and zero cost when idle", "Guaranteed 100% CPU clock speed", "It provides unlimited hard drive storage", "It runs Python code faster than C++"],
                        "correct": 0,
                        "explanation": "Lambda abstracts infrastructure management entirely, automatically scaling execution capacity to match incoming request volume and charging solely for executed compute time."
                    }
                ]
            }
        ],
        "project": {
            "title": "Highly Available Multi-Tier Web Application on AWS",
            "description": "Architect and deploy an enterprise-grade cloud architecture on AWS: configure a custom VPC across two Availability Zones with public/private subnets and NAT Gateways, deploy an Auto Scaling Group of web instances behind an Application Load Balancer, and integrate an S3 bucket with strict IAM security policies.",
            "objective": "Build a resilient, fault-tolerant cloud architecture following the AWS Well-Architected Framework.",
            "requirements": ["Custom VPC with 2 public subnets, 2 private subnets, and Route Tables", "Application Load Balancer distributing HTTP traffic across multiple AZs", "Auto Scaling Group with dynamic scaling policies", "S3 bucket with encrypted storage and least-privilege IAM policy"],
            "steps": ["Create VPC, subnets, Internet Gateway, and NAT Gateway routing", "Configure Security Groups enforcing least-privilege traffic flow", "Launch Application Load Balancer and target groups", "Deploy EC2 auto-scaling launch template and simulate instance failure"],
            "expected_output": "A production-ready AWS cloud infrastructure that survives the simulated termination of an entire Availability Zone without dropping web traffic.",
            "difficulty": "intermediate"
        }
    },

    # ── 2. Microsoft Azure Fundamentals & Services ────────────────────────────
    {
        "slug": "azure-cloud-computing",
        "title": "Microsoft Azure Fundamentals & Services",
        "description": "Master enterprise cloud solutions on Microsoft Azure: Resource Groups, Azure Virtual Machines, Azure Blob Storage, Entra ID (Azure AD), Virtual Networks, and App Services.",
        "difficulty": "intermediate",
        "duration_weeks": 7,
        "category": "cloud",
        "skills_gained": ["Microsoft Entra ID (Azure AD)", "Azure Resource Manager (ARM)", "Azure Blob Storage & Tiers", "Azure Virtual Machines & VNETs", "Azure App Services & Deployment Slots", "Azure Role-Based Access Control (RBAC)"],
        "prerequisites_text": "Basic comprehension of networking and operating systems.",
        "modules": [
            {
                "number": 1,
                "title": "Azure Architecture, Resource Groups & Entra ID Security",
                "description": "Understand Azure Geographies, Regions, Resource Groups, Azure Resource Manager (ARM), and identity management with Microsoft Entra ID.",
                "hours": 6.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Azure Resource Hierarchy, ARM Templates & Entra ID (Azure AD)",
                        "minutes": 35,
                        "content": blocks(
                            heading("Microsoft Azure Enterprise Cloud Architecture"),
                            text("Microsoft Azure is the premier cloud provider for enterprise corporate environments, deeply integrated with Windows Server, Active Directory, and Office 365. Azure organizes infrastructure through a clear governance hierarchy: Management Groups -> Subscriptions -> Resource Groups -> Resources."),
                            lst("Resource Groups (RG): Logical containers holding related Azure resources for a unified lifecycle, billing, and permission boundary.",
                                "Azure Resource Manager (ARM): The unified management layer handling deployments via declarative JSON/Bicep templates.",
                                "Microsoft Entra ID (formerly Azure AD): Cloud-based identity and access management service handling Single Sign-On (SSO) and Multi-Factor Authentication (MFA).",
                                "Role-Based Access Control (RBAC): Assigning permissions (Owner, Contributor, Reader) at exact scope levels."),
                            code("# Azure CLI: Create Resource Group and Role Assignment\naz group create --name rg-production-workloads --location eastus\n\n# Assign Contributor role to a managed identity scoped to the resource group\naz role assignment create \\\n    --assignee 00000000-0000-0000-0000-000000000000 \\\n    --role Contributor \\\n    --resource-group rg-production-workloads", "bash", "Created isolated resource group and applied RBAC boundary in Azure Cloud"),
                            tip("Organize resource groups by workload environment and lifecycle (e.g., rg-app-prod, rg-app-dev) so deleting an environment is as simple as deleting the resource group."),
                            warn("Never deploy resources directly without tags! Always mandate Resource Tags (Environment, Owner, CostCenter) to track cloud expenditures across corporate departments."),
                            example("95% of Fortune 500 enterprises use Microsoft Entra ID and Azure to secure employee cloud access and enterprise web portals."),
                            practice("What happens to the resources inside an Azure Resource Group if the Resource Group is deleted?", "All resources contained within that Resource Group (VMs, storage accounts, virtual networks, disks) are permanently deleted together.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary role of an Azure Resource Group?",
                        "options": ["A logical container that holds related resources for unified management, billing, and access control", "A physical data center building", "A program that writes C# code", "A tool for sending email messages"],
                        "correct": 0,
                        "explanation": "Resource Groups aggregate related Azure resources sharing a common lifecycle, simplifying deployments, RBAC permission inheritance, and cost monitoring."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Azure Storage, Blob Tiers & Virtual Networks (VNet)",
                "description": "Configure Azure Storage Accounts (Hot, Cool, Cold, Archive tiers), manage private Virtual Networks (VNets), Network Security Groups (NSGs), and peering.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Azure Blob Storage Tiers, VNet Subnets & Network Security Groups",
                        "minutes": 35,
                        "content": blocks(
                            heading("Storage & Networking in Microsoft Azure"),
                            text("Azure Storage provides massive, durable cloud storage for unstructured files, disks, and tables. Choosing the correct storage access tier is crucial for optimizing cloud budgets while meeting data retrieval SLAs."),
                            lst("Hot Tier: Optimized for frequently accessed data (lowest retrieval cost, highest storage cost).",
                                "Cool Tier: For data stored for at least 30 days and accessed infrequently (e.g., monthly invoices).",
                                "Archive Tier: For long-term backups stored for at least 180 days with flexible retrieval latency (several hours to rehydrate).",
                                "Azure Virtual Network (VNet): Private IP networking space segmented into subnets, protected by Network Security Groups (NSGs)."),
                            code("# Azure CLI: Provision Storage Account with Lifecycle Management\naz storage account create \\\n    --name stenterpriseprod \\\n    --resource-group rg-production-workloads \\\n    --location eastus \\\n    --sku Standard_GRS \\\n    --kind StorageV2 \\\n    --access-tier Hot \\\n    --https-only true", "bash", "Provisioned geo-redundant storage (GRS) with automatic HTTPS enforcement"),
                            tip("Configure Azure Storage Lifecycle Management rules to automatically transition blobs from Hot to Cool after 30 days and to Archive after 90 days."),
                            warn("Rehydrating blobs from the Archive tier takes several hours! Never store operational assets required for immediate disaster recovery in the Archive tier without testing rehydration SLAs."),
                            example("Global healthcare systems store patient medical imaging files in Azure Hot storage for 60 days, transitioning them to Archive tier to comply with 7-year regulatory retention mandates."),
                            practice("What is VNet Peering in Microsoft Azure?", "VNet Peering seamlessly connects two Azure Virtual Networks across the Microsoft private backbone network, allowing VMs in different networks to communicate with private IP latency.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Which Azure Blob Storage tier offers the lowest storage cost per gigabyte for long-term historical records that are rarely accessed?",
                        "options": ["Archive Tier", "Hot Tier", "Premium SSD Tier", "Cool Tier"],
                        "correct": 0,
                        "explanation": "The Archive tier offers the lowest storage cost, designed for compliance and archival data that can tolerate retrieval delays of several hours."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Azure App Services, Deployment Slots & Azure Functions",
                "description": "Deploy managed web applications with Azure App Services, execute zero-downtime blue/green deployments using Deployment Slots, and build serverless Azure Functions.",
                "hours": 7.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "PaaS Web Hosting with App Services, Zero-Downtime Slots & Functions",
                        "minutes": 35,
                        "content": blocks(
                            heading("Platform as a Service (PaaS) on Azure"),
                            text("Managing operating system patches and web server configurations on raw Virtual Machines wastes engineering time. Azure App Service is a fully managed Platform as a Service (PaaS) that runs enterprise web applications with automated scaling, custom domains, SSL certificates, and zero-downtime deployment slots."),
                            lst("Azure App Service Plans: Defines the compute resources, pricing tier, and scaling limits for hosted web applications.",
                                "Deployment Slots: Live staging environments with their own hostnames. Developers deploy to a 'staging' slot, run integration tests, and perform a zero-downtime swap to 'production'.",
                                "Azure Functions: Serverless event-driven compute executing C#, Python, or JavaScript functions triggered by HTTP, Queue, or Timer events."),
                            code("# Azure CLI: Deploy to Staging Slot and Swap to Production\naz webapp deployment slot create \\\n    --name app-enterprise-prod \\\n    --resource-group rg-production-workloads \\\n    --slot staging\n\n# Deploy new release to staging slot...\n# Perform instant zero-downtime traffic swap:\naz webapp deployment slot swap \\\n    --name app-enterprise-prod \\\n    --resource-group rg-production-workloads \\\n    --slot staging \\\n    --target-slot production", "bash", "Traffic instantly swapped to new release with 0 seconds downtime"),
                            tip("Deployment slots warm up instances before the swap occurs, eliminating cold-start latency and ensuring zero dropped client connections during releases."),
                            warn("Be aware of slot-specific application settings! Settings like database connection strings can be marked as 'slot settings' so staging continues pointing to staging databases after a swap."),
                            example("E-commerce retailers use Azure App Service deployment slots to deploy Black Friday storefront updates without taking web stores offline."),
                            practice("What is the primary advantage of Azure App Service Deployment Slots?", "Deployment slots allow teams to validate new code releases in a real cloud staging environment and perform instantaneous, zero-downtime traffic swaps to production with instant rollback capability.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What happens during an Azure App Service Deployment Slot Swap?",
                        "options": ["Virtual network routing rules are updated to instantly redirect production traffic to the pre-warmed staging slot with zero downtime", "The server is formatted and reinstalled", "All databases are wiped clean", "Users are logged out forcibly"],
                        "correct": 0,
                        "explanation": "A slot swap warms up the worker instances and swaps the virtual IP addresses/routing rules, instantly promoting staging to production with zero service interruption."
                    }
                ]
            }
        ],
        "project": {
            "title": "Enterprise Cloud Web Solution on Microsoft Azure",
            "description": "Design and provision an enterprise Azure cloud architecture: configure an Azure Resource Group with RBAC permissions, provision a Virtual Network with Network Security Groups, deploy an Azure App Service with staging/production deployment slots, and configure Blob Storage with lifecycle management policies.",
            "objective": "Build a scalable, secure enterprise cloud infrastructure on Microsoft Azure.",
            "requirements": ["Azure Resource Group with role-based access control (RBAC)", "Custom Virtual Network with subnet segmentation and NSG rules", "Azure App Service with configured staging deployment slot", "Azure Storage account with automated lifecycle management policy"],
            "steps": ["Provision resource group and define network security boundaries", "Deploy Azure App Service plan and initialize web application", "Create staging deployment slot and test traffic swap mechanics", "Configure storage account with lifecycle tiering rules"],
            "expected_output": "A fully functional Azure PaaS infrastructure demonstrating zero-downtime deployment capabilities and secure enterprise storage tiering.",
            "difficulty": "intermediate"
        }
    },

    # ── 3. Google Cloud Platform (GCP) Architecture ───────────────────────────
    {
        "slug": "google-cloud-platform",
        "title": "Google Cloud Platform (GCP) Architecture",
        "description": "Architect high-performance cloud applications on Google Cloud Platform: Compute Engine, Google Cloud Storage, BigQuery petabyte data warehousing, Cloud Run, and GKE.",
        "difficulty": "intermediate",
        "duration_weeks": 8,
        "category": "cloud",
        "skills_gained": ["Google Cloud IAM & Projects", "Compute Engine & Custom Machine Types", "Google Cloud Storage (GCS)", "BigQuery Petabyte Analytics", "Cloud Run Serverless Containers", "Google Kubernetes Engine (GKE) Basics"],
        "prerequisites_text": "Foundational understanding of Linux and cloud computing concepts.",
        "modules": [
            {
                "number": 1,
                "title": "GCP Projects, IAM Service Accounts & Compute Engine",
                "description": "Understand GCP resource hierarchy (Organization, Folders, Projects), Service Account keys, Compute Engine virtual machines, and custom machine types.",
                "hours": 6.5,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "GCP Resource Hierarchy, IAM Roles & Compute Engine Provisioning",
                        "minutes": 35,
                        "content": blocks(
                            heading("Google Cloud Platform Architecture"),
                            text("Google Cloud Platform (GCP) is built upon the same planetary-scale infrastructure that powers Google Search, YouTube, and Gmail. GCP organizes all resources under a unified hierarchy: Organization -> Folders -> Projects -> Resources."),
                            lst("Projects: The fundamental governance and billing entity. Every resource in GCP belongs to exactly one Project.",
                                "IAM Roles: Primitive (Owner, Editor, Viewer), Predefined (e.g., Compute Admin, Storage Object Viewer), and Custom Roles.",
                                "Service Accounts: Non-human service identities used by applications to authenticate via Google-managed OAuth2 tokens.",
                                "Compute Engine (GCE): Virtual Machines offering custom vCPU and memory configurations tailored to specific workload ratios."),
                            code("# Google Cloud CLI (gcloud): Provision Compute Engine Instance\ngcloud compute instances create web-instance-1 \\\n    --project=prod-fintech-analytics \\\n    --zone=us-central1-a \\\n    --machine-type=e2-standard-4 \\\n    --network-interface=network=default,network-tier=PREMIUM \\\n    --metadata=startup-script='#! /bin/bash\n    apt-get update && apt-get install -y nginx' \\\n    --tags=http-server", "bash", "Provisioned instance with premium global Google fiber routing in 14 seconds"),
                            tip("Use Google's Premium Tier network routing. It ingests client traffic at the nearest Google edge PoP and routes across Google's private global fiber network rather than the public transit internet."),
                            warn("Never commit service account JSON keys to GitHub repositories! Use Workload Identity Federation to authenticate external applications and GitHub Actions securely without downloadable private keys."),
                            example("Snapchat and PayPal run core compute and big data analytics workloads on Google Cloud infrastructure."),
                            practice("What is the difference between Predefined IAM Roles and Primitive IAM Roles in GCP?", "Primitive roles (Owner, Editor, Viewer) grant broad, dangerous permissions across the entire project. Predefined roles grant granular, least-privilege permissions to specific services (e.g., Storage Object Viewer).")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "In the Google Cloud resource hierarchy, what is the mandatory parent container for all resources (VMs, buckets, databases)?",
                        "options": ["A GCP Project", "An Excel spreadsheet", "A local desktop folder", "A Google Drive account"],
                        "correct": 0,
                        "explanation": "Every resource in Google Cloud must belong to a single GCP Project, which forms the boundary for billing, IAM permissions, and API enablement."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Serverless Containers with Cloud Run & Cloud Storage",
                "description": "Deploy containerized microservices with Cloud Run (auto-scaling to zero), manage Google Cloud Storage (GCS) buckets, and configure Cloud Functions.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Cloud Run Serverless Containerization & GCS Object Storage",
                        "minutes": 35,
                        "content": blocks(
                            heading("Serverless Containers with Google Cloud Run"),
                            text("Traditional serverless (AWS Lambda) forces developers into proprietary runtime environments with packaging restrictions. Google Cloud Run pioneered Serverless Containers: build any standard Docker container listening on PORT 8080, and Cloud Run runs it with automatic scaling from 0 to 1,000+ instances in seconds."),
                            lst("Container Portability: Any language, any framework (FastAPI, Spring, Express, Go), packaged as a Docker container.",
                                "Scale to Zero: Incurs zero cost when there is no incoming traffic.",
                                "Concurrency: Unlike Lambda (which runs 1 request per container), Cloud Run handles up to 1,000 concurrent requests per container instance, dramatically reducing cold-start overhead.",
                                "Google Cloud Storage (GCS): Object storage offering Standard, Nearline, Coldline, and Archive classes."),
                            code("# Deploy Docker Container directly to Cloud Run\ngcloud run deploy customer-api \\\n    --image gcr.io/prod-fintech-analytics/customer-api:v1.2 \\\n    --platform managed \\\n    --region us-central1 \\\n    --allow-unauthenticated \\\n    --concurrency 80 \\\n    --cpu 2 \\\n    --memory 2Gi", "bash", "Service [customer-api] revision deployed: https://customer-api-uc.a.run.app"),
                            tip("Set a minimum instance count (--min-instances 1) on Cloud Run for latency-critical production APIs to completely eliminate cold starts."),
                            warn("Cloud Run containers are strictly stateless. Any temporary files written to the local filesystem are stored in RAM; all persistent data must be saved to GCS or a database."),
                            example("Major digital media companies run video rendering and image processing microservices on Cloud Run, scaling up to thousands of containers during breaking news events."),
                            practice("What is the primary difference between Cloud Run and Google Kubernetes Engine (GKE)?", "Cloud Run is a fully managed serverless platform requiring zero cluster management or node configuration; GKE provides full control over Kubernetes clusters, daemon sets, and custom networking.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary advantage of Google Cloud Run over traditional function-as-a-service platforms?",
                        "options": ["It runs any standard Docker container and supports high concurrency (multiple requests per container instance) with automatic scale-to-zero", "It requires writing code in Go only", "It does not connect to the internet", "It deletes containers every 5 minutes"],
                        "correct": 0,
                        "explanation": "Cloud Run allows developers to deploy arbitrary Docker container images with multi-concurrency per container, combining the flexibility of containers with serverless scaling."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Petabyte Data Warehousing with Google BigQuery",
                "description": "Execute sub-second SQL analytics across billions of rows in BigQuery: serverless slots, columnar Capacitor storage, partitioning, clustering, and cost optimization.",
                "hours": 7.5,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "BigQuery Serverless Architecture, Partitioning & Clustering",
                        "minutes": 35,
                        "content": blocks(
                            heading("Petabyte-Scale SQL with Google BigQuery"),
                            text("Google BigQuery is an enterprise serverless data warehouse capable of querying petabytes of data in seconds. BigQuery separates compute (distributed Dremel execution slots) from storage (Colossus/Capacitor columnar storage) connected by Jupiter 10-terabit network fabric, eliminating the need to provision or manage database clusters."),
                            lst("Serverless Query Engine: Queries scale dynamically across thousands of worker slots without provisioning instances.",
                                "Columnar Storage (Capacitor): Stores data by column; BigQuery bills strictly based on the number of bytes scanned by the columns in your query.",
                                "Table Partitioning: Dividing tables by ingestion date or timestamp column to limit data scanned during queries.",
                                "Table Clustering: Sorting data within partitions by up to 4 columns to co-locate related records and eliminate unneeded scans."),
                            code("-- BigQuery Optimized Partitioned & Clustered Query\nSELECT\n    merchant_category,\n    COUNT(*) AS total_transactions,\n    SUM(transaction_amount) AS total_volume\nFROM `prod-fintech-analytics.reporting.fact_transactions`\nWHERE transaction_date BETWEEN '2025-01-01' AND '2025-01-31'\n  AND country_code = 'US'\nGROUP BY merchant_category;", "sql", "Query processed 1.2GB instead of 450GB (99.7% cost reduction via partition pruning!)"),
                            tip("Always inspect the BigQuery query validator before executing: 'This query will process X GB when run'. Use SELECT column_names rather than SELECT * to avoid unnecessary scan costs."),
                            warn("Never run 'SELECT *' on multi-terabyte BigQuery tables! Because BigQuery charges per byte scanned, querying all columns needlessly burns cloud budget."),
                            example("Twitter/X, The Home Depot, and UPS analyze billions of operational telemetry records and package routes in real-time using Google BigQuery."),
                            practice("What is the difference between partitioning and clustering in BigQuery?", "Partitioning divides a table into discrete daily or monthly segments. Clustering sorts the data within those segments by specific high-cardinality keys (like user_id or country_code) to prune data scans further.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "Why is running 'SELECT *' considered a severe antipattern in Google BigQuery?",
                        "options": ["Because BigQuery uses columnar storage and bills based on the total bytes scanned; selecting all columns reads every column on disk and drastically increases query costs", "Because BigQuery cannot return more than 10 rows", "Because SELECT * causes the database to delete data", "Because it is invalid SQL syntax in BigQuery"],
                        "correct": 0,
                        "explanation": "BigQuery's pricing model charges based on bytes scanned from columnar storage; querying unnecessary columns multiplies costs unnecessarily."
                    }
                ]
            }
        ],
        "project": {
            "title": "Scalable Cloud Native Solution on Google Cloud Platform",
            "description": "Construct and deploy an end-to-end cloud solution on GCP: package a containerized web application, deploy it to Google Cloud Run with custom concurrency, configure a Cloud Storage bucket with IAM service account permissions, and build an optimized partitioned/clustered BigQuery analytics dataset.",
            "objective": "Build a production-grade serverless and analytical cloud architecture using GCP best practices.",
            "requirements": ["Dockerized microservice deployed to Google Cloud Run", "GCS bucket with granular IAM Service Account permissions", "BigQuery dataset with partitioned and clustered table schemas", "Validated cost-optimized query performance benchmarks"],
            "steps": ["Containerize application and deploy to Cloud Run with auto-scaling", "Configure GCS bucket with least-privilege IAM access policies", "Create BigQuery reporting table with date partitioning and clustering", "Benchmark query execution scan size and document architecture"],
            "expected_output": "A fully functional GCP architecture demonstrating serverless container scaling and sub-second analytical queries across millions of rows.",
            "difficulty": "intermediate"
        }
    },

    # ── 4. Docker & Kubernetes Container Orchestration ────────────────────────
    {
        "slug": "docker-kubernetes",
        "title": "Docker & Kubernetes Container Orchestration",
        "description": "Master containerization and cloud-native orchestration: Dockerfiles, multi-stage builds, Docker Compose, Kubernetes Pods, Deployments, Services, ConfigMaps, and Ingress controllers.",
        "difficulty": "advanced",
        "duration_weeks": 9,
        "category": "cloud",
        "skills_gained": ["Production Dockerfiles", "Multi-Stage Build Optimization", "Docker Compose Multi-Container Stacks", "Kubernetes Pods & Deployments", "Cluster Networking & Services (ClusterIP, NodePort)", "Ingress Controllers & Rolling Updates"],
        "prerequisites_text": "Intermediate Linux command-line skills and basic understanding of microservices.",
        "modules": [
            {
                "number": 1,
                "title": "Containerization Fundamentals, Dockerfile Best Practices & Multi-Stage Builds",
                "description": "Understand Linux namespaces and cgroups, write secure non-root Dockerfiles, leverage build caching, and reduce image sizes using multi-stage builds.",
                "hours": 7.0,
                "level": "beginner",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Linux Namespaces, Docker Engine & Minimal Multi-Stage Images",
                        "minutes": 35,
                        "content": blocks(
                            heading("The Container Revolution: Solving 'It Works on My Machine'"),
                            text("Virtual Machines (VMs) virtualize physical hardware, requiring a full guest operating system (gigabytes of RAM and slow boot times). Containers share the host Linux kernel while virtualizing the operating system through Linux Namespaces (process isolation) and cgroups (resource limits). Docker packages applications with their exact dependencies into lightweight, immutable container images."),
                            lst("Linux Namespaces: Provide isolated process trees (PID), network interfaces (NET), and mount points (MNT).",
                                "Control Groups (cgroups): Enforce hardware resource constraints (CPU limits, RAM limits) per container.",
                                "Layer Caching: Docker caches layers; place infrequently changing dependencies (requirements.txt, package.json) before application source code to maximize build speed.",
                                "Multi-Stage Builds: Use heavy compiler environments in Stage 1 and copy only compiled binaries to a minimal runtime base (Alpine or Distroless) in Stage 2."),
                            code("# Production Multi-Stage Dockerfile for Go/Python\n# Stage 1: Build & Compile\nFROM golang:1.22-alpine AS builder\nWORKDIR /app\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=linux go build -o main .\n\n# Stage 2: Ultra-Minimal Production Runtime\nFROM scratch\nCOPY --from=builder /app/main /main\nEXPOSE 8080\nUSER 10001\nENTRYPOINT [\"/main\"]", "dockerfile", "Final production image size: 12MB (vs 850MB standard image) with zero security CVEs"),
                            tip("Never run containers as root (USER 0)! Always create and switch to an unprivileged non-root user (USER 1001) in production Dockerfiles."),
                            warn("Avoid using 'latest' tags in production Dockerfiles! Always pin specific image versions (e.g., node:20.11-alpine) to guarantee deterministic builds."),
                            example("Google runs over 4 billion container instances per week across their global infrastructure using container isolation primitives."),
                            practice("Why do multi-stage builds produce dramatically smaller and more secure images?", "Multi-stage builds leave compilers, package managers, and header files behind in the build stage, copying only the final compiled artifact into a pristine, minimal runtime container.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What Linux kernel technologies provide process isolation and resource limits for Docker containers?",
                        "options": ["Namespaces (for isolation) and Control Groups / cgroups (for resource constraints)", "The Windows Registry", "Ext4 filesystem formatting", "BIOS hardware firmware"],
                        "correct": 0,
                        "explanation": "Namespaces isolate what a container can see (processes, networking, mounts), while cgroups regulate what resources a container can use (CPU, memory)."
                    }
                ]
            },
            {
                "number": 2,
                "title": "Docker Compose & Local Multi-Container Microservices",
                "description": "Orchestrate multi-container microservice environments with Docker Compose: networking, volumes, environment variables, healthchecks, and dependency sequencing.",
                "hours": 7.0,
                "level": "intermediate",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Multi-Container Orchestration, Bridge Networks & Named Volumes",
                        "minutes": 35,
                        "content": blocks(
                            heading("Orchestrating Local Microservice Stacks"),
                            text("Real-world applications do not run as a single container; they require web APIs, relational databases, in-memory caches, and background workers. Docker Compose allows developers to define and run multi-container applications using a single declarative YAML file."),
                            lst("Service Discovery: Docker Compose automatically creates an internal DNS bridge network where containers resolve each other by service name (e.g., http://postgres:5432).",
                                "Named Volumes: Persist database data on the host machine across container restarts and destruction.",
                                "Healthchecks & depends_on: Ensure downstream application containers wait until the database reports healthy before starting.",
                                "Environment Overrides: Manage separate environment files (.env.local, .env.prod) cleanly."),
                            code("# docker-compose.yml: Full-Stack Microservice Architecture\nversion: '3.8'\nservices:\n  api:\n    build: .\n    ports: ['8000:8000']\n    environment:\n      - DATABASE_URL=postgresql://user:pass@db:5432/appdb\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16-alpine\n    volumes: [pgdata:/var/lib/postgresql/data]\n    environment: [POSTGRES_USER=user, POSTGRES_PASSWORD=pass, POSTGRES_DB=appdb]\n    healthcheck:\n      test: ['CMD-SHELL', 'pg_isready -U user -d appdb']\n      interval: 5s\n      retries: 5\nvolumes:\n  pgdata:", "yaml", "Runs full microservice stack with automated DNS service discovery in one command"),
                            tip("Use 'docker compose down -v' only when you intentionally want to wipe persistent database volumes; standard 'docker compose down' stops containers while preserving data."),
                            warn("Do not expose database ports (like 5432) to the host machine in production compose files unless necessary for external tools; internal bridge networking connects containers securely."),
                            example("Development teams use Docker Compose to replicate full production microservice environments on developer laptops with a single command."),
                            practice("How do containers communicate with each other in Docker Compose?", "Docker Compose creates an automatic user-defined bridge network with an internal DNS resolver, allowing containers to reach each other using their service names as hostnames.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "How does service discovery work between containers in a Docker Compose network?",
                        "options": ["Containers automatically resolve each other using service names (like 'db' or 'redis') through internal DNS", "Developers must hardcode IP addresses into source code", "Containers communicate via physical USB cables", "Containers cannot communicate"],
                        "correct": 0,
                        "explanation": "Docker Compose creates a private bridge network with embedded DNS resolution, allowing containers to connect via service names defined in the YAML file."
                    }
                ]
            },
            {
                "number": 3,
                "title": "Kubernetes (K8s) Architecture, Pods, Deployments & Ingress",
                "description": "Master production Kubernetes: Control Plane components, Pods, Deployments, ReplicaSets, Services (ClusterIP, NodePort, LoadBalancer), ConfigMaps, and Ingress routing.",
                "hours": 8.0,
                "level": "advanced",
                "lessons": [
                    {
                        "number": 1,
                        "title": "Kubernetes Control Plane, Declarative Deployments & Self-Healing",
                        "minutes": 35,
                        "content": blocks(
                            heading("Production Orchestration with Kubernetes"),
                            text("When running hundreds of containers across dozens of physical servers, Docker Compose is insufficient. Kubernetes (K8s) is the industry standard container orchestrator, providing automated scheduling, self-healing, rolling updates, and service discovery across compute clusters."),
                            lst("Control Plane: API Server (central hub), etcd (distributed key-value store), Scheduler (assigns pods to nodes), Controller Manager (reconciles desired state).",
                                "Worker Nodes: Kubelet (node agent communicating with API server), Container Runtime (containerd), Kube-Proxy (networking).",
                                "Pods: The smallest deployable unit in K8s, containing one or more tightly coupled containers sharing network IP and storage volumes.",
                                "Deployments & ReplicaSets: Declarative controllers that maintain the desired number of pod replicas and manage zero-downtime rolling updates."),
                            code("# Kubernetes Deployment Manifest\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: payment-api\n  labels: { app: payment }\nspec:\n  replicas: 3\n  strategy:\n    type: RollingUpdate\n    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }\n  selector:\n    matchLabels: { app: payment }\n  template:\n    metadata: { labels: { app: payment } }\n    spec:\n      containers:\n      - name: api\n        image: payment-api:v2.0\n        ports: [{ containerPort: 8080 }]\n        resources:\n          limits: { cpu: '500m', memory: '512Mi' }\n          requests: { cpu: '100m', memory: '128Mi' }", "yaml", "Kubernetes guarantees 3 healthy replicas with zero downtime during version rollouts"),
                            tip("Always define both resource requests and limits in pod manifests. Requests guarantee scheduling capacity; limits prevent runaway memory leaks from killing neighboring pods."),
                            warn("Never deploy raw Pods directly into a cluster! Always wrap pods in a Deployment or StatefulSet controller to ensure automatic self-healing if a worker node crashes."),
                            example("Spotify orchestrates hundreds of backend microservices across thousands of Kubernetes nodes in Google Cloud and AWS."),
                            practice("What happens in Kubernetes if a worker node experiences hardware failure?", "The Controller Manager detects missed heartbeats from the node's Kubelet and automatically reschedules the affected Pods onto healthy worker nodes to restore the desired replica count.")
                        )
                    }
                ],
                "quiz": [
                    {
                        "question": "What is the primary role of the Kubernetes Controller Manager in the control plane?",
                        "options": ["It continuously monitors the cluster and reconciles the actual state with the desired declarative state", "It prints physical paper copies of Dockerfiles", "It compiles Go code into C++", "It manages monitor display brightness"],
                        "correct": 0,
                        "explanation": "The Controller Manager runs continuous reconciliation loops, comparing the current cluster state with the declared desired state and making adjustments to resolve discrepancies."
                    }
                ]
            }
        ],
        "project": {
            "title": "Cloud-Native Containerized Microservice Cluster Deployment",
            "description": "Build, containerize, and orchestrate a complete microservice architecture: create a secure multi-stage Dockerfile, configure a local multi-service stack with Docker Compose and healthchecks, author declarative Kubernetes manifests (Deployment, Service, ConfigMap), and execute a zero-downtime rolling update.",
            "objective": "Demonstrate mastery of production containerization and Kubernetes orchestration.",
            "requirements": ["Multi-stage Dockerfile with non-root user and minimal image size (<50MB)", "Docker Compose file orchestrating web service and persistent database", "Kubernetes Deployment manifest with resource requests/limits and rolling update strategy", "Kubernetes ClusterIP service and Ingress routing manifest"],
            "steps": ["Build and optimize container image with multi-stage compilation", "Verify multi-container networking using Docker Compose", "Deploy application manifests to a local Kubernetes cluster (Minikube / Kind)", "Trigger rolling update and verify zero dropped requests during deployment"],
            "expected_output": "A fully functional, containerized microservice deployed to Kubernetes with verified self-healing and zero-downtime rolling update mechanics.",
            "difficulty": "advanced"
        }
    }
]
