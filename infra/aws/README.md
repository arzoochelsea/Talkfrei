# AWS staging infrastructure

This Terraform configuration provisions an isolated VPC, EC2 host, encrypted EBS, IMDSv2 and Session Manager access in Frankfurt. No inbound ports are opened. It prepares a host, not an automatically deployed public application. No AWS resources have been created.

AWS charges for EC2, EBS, public IPv4 and possibly transfer; do not assume free tier. Review pricing and set a budget before applying. Use an AWS identity with appropriate permissions and keep state private. Never pass Gemini keys through Terraform variables or user data.

Run terraform init, terraform fmt -check, terraform validate and terraform plan from this directory. Review the plan before any apply. After explicitly authorizing provisioning, use AWS Systems Manager Session Manager to access the host; install the Docker Compose plugin using the official Docker installation instructions for your OS, clone the reviewed repository commit, and supply environment secrets privately. Bind Compose services to localhost and use SSM port forwarding. Destroy the staging resources when finished. Do not expose Grafana, Prometheus or an unencrypted application publicly. Production HTTPS, state backend, backups and deployment automation are out of scope.
