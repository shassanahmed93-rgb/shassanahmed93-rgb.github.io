package main

import future.keywords.contains
import future.keywords.if
import future.keywords.in

# Public S3 access protections must be enabled.
# Indicative mapping: SOC 2 CC6.1; PCI DSS 7.2.
deny contains msg if {
  some bucket in input.resource_changes
  bucket.type == "aws_s3_bucket"
  bucket.change.actions[_] == "create"
  not public_access_configured(bucket.address)
  finding := {"id":"S3_PUBLIC_ACCESS","address":bucket.address,"owner":"cloud-platform","control":"SOC 2 CC6.1; PCI DSS 7.2 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: a complete S3 public-access block is required (%s)", [finding.id, bucket.address, finding.control])
}

public_access_configured(bucket_address) if {
  bucket_name := split(bucket_address, ".")[1]
  some access in input.resource_changes
  access.type == "aws_s3_bucket_public_access_block"
  split(access.address, ".")[1] == bucket_name
  access.change.after.block_public_acls == true
  access.change.after.block_public_policy == true
  access.change.after.ignore_public_acls == true
  access.change.after.restrict_public_buckets == true
}

# Require a separate default-encryption configuration for every bucket.
# Indicative mapping: SOC 2 CC6.7; PCI DSS 3.5.1 only where stored account data is in scope.
deny contains msg if {
  some bucket in input.resource_changes
  bucket.type == "aws_s3_bucket"
  bucket.change.actions[_] == "create"
  not encryption_configured(bucket.address)
  finding := {"id":"S3_ENCRYPTION","address":bucket.address,"owner":"cloud-platform","control":"SOC 2 CC6.7; PCI DSS 3.5.1 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: default server-side encryption is required (%s)", [finding.id, bucket.address, finding.control])
}

encryption_configured(bucket_address) if {
  bucket_name := split(bucket_address, ".")[1]
  expected_address := sprintf("aws_s3_bucket_server_side_encryption_configuration.%s", [bucket_name])
  some encryption in input.resource_changes
  encryption.address == expected_address
  encryption.change.actions[_] == "create"
  encryption.change.after.rule[0].apply_server_side_encryption_by_default.sse_algorithm != ""
}

# SSH must never be open to the public internet.
# Indicative mapping: SOC 2 CC6.6; PCI DSS 1.3.1.
deny contains msg if {
  some sg in input.resource_changes
  sg.type == "aws_security_group"
  some rule in sg.change.after.ingress
  rule.from_port <= 22
  rule.to_port >= 22
  rule.protocol == "tcp"
  "0.0.0.0/0" in rule.cidr_blocks
  finding := {"id":"SSH_WORLD_OPEN","address":sg.address,"owner":"cloud-platform","control":"SOC 2 CC6.6; PCI DSS 1.3.1 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: SSH ingress from 0.0.0.0/0 is prohibited (%s)", [finding.id, sg.address, finding.control])
}

# An exception is valid only for the exact policy + resource, with an accountable
# owner, justification, approval state, and expiry on/after the injected evaluation date.
exception_active(finding) if {
  some exception in data.exceptions
  exception.rule_id == finding.id
  exception.resource == finding.address
  exception.owner != ""
  exception.justification != ""
  exception.status == "approved"
  exception.expires_at >= input.evaluation_date
}
