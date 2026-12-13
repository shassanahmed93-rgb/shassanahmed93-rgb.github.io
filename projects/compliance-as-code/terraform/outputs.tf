output "evidence_bucket_name" {
  value       = aws_s3_bucket.evidence.bucket
  description = "Name of the illustrative evidence bucket."
}

output "admin_security_group_id" {
  value       = aws_security_group.admin.id
  description = "Security group ID for the illustrative admin path."
}
