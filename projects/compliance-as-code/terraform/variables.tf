variable "aws_region" {
  description = "AWS region for the illustrative infrastructure."
  type        = string
  default     = "us-east-1"
}
variable "bucket_name" {
  description = "Globally unique bucket name; do not store real data here."
  type        = string
}
variable "vpc_id" {
  description = "Existing VPC ID. The lab does not create networking."
  type        = string
}
variable "admin_cidrs" {
  description = "Approved administrative source CIDRs."
  type        = list(string)
  default     = ["192.0.2.10/32"]
}
