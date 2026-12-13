package main

# SOC 2 CC6.1 / PCI DSS 7.2 (indicative): block public data access.
deny contains msg if {
  some rc in input.resource_changes
  rc.type == "aws_s3_bucket"
  rc.change.after
  public_access_not_blocked(rc.change.after)
  finding := {"id":"S3_PUBLIC_ACCESS","address":rc.address,"owner":"cloud-platform","control":"SOC 2 CC6.1; PCI DSS 7.2 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: S3 public access protections are incomplete (%s)", [finding.id, rc.address, finding.control])
}
public_access_not_blocked(after) if { not after.public_access_block[0].block_public_acls }
public_access_not_blocked(after) if { not after.public_access_block[0].block_public_policy }
public_access_not_blocked(after) if { not after.public_access_block[0].ignore_public_acls }
public_access_not_blocked(after) if { not after.public_access_block[0].restrict_public_buckets }

# SOC 2 CC6.7 / PCI DSS 3.5.1 (indicative where stored account data is in scope).
deny contains msg if {
  some rc in input.resource_changes
  rc.type == "aws_s3_bucket"
  rc.change.after
  not encryption_configured(rc.address)
  finding := {"id":"S3_ENCRYPTION","address":rc.address,"owner":"cloud-platform","control":"SOC 2 CC6.7; PCI DSS 3.5.1 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: default server-side encryption is required (%s)", [finding.id, rc.address, finding.control])
}
encryption_configured(address) if {
  some rc in input.resource_changes
  rc.address == address
  rc.type == "aws_s3_bucket_server_side_encryption_configuration"
  rc.change.actions[_] == "create"
}

# SOC 2 CC6.6 / PCI DSS 1.3.1 (indicative): prohibit public SSH ingress.
deny contains msg if {
  some rc in input.resource_changes
  rc.type == "aws_security_group"
  rc.change.after
  some rule in rc.change.after.ingress
  rule.from_port <= 22
  rule.to_port >= 22
  rule.protocol == "tcp"
  "0.0.0.0/0" in rule.cidr_blocks
  finding := {"id":"SSH_WORLD_OPEN","address":rc.address,"owner":"cloud-platform","control":"SOC 2 CC6.6; PCI DSS 1.3.1 (indicative)"}
  not exception_active(finding)
  msg := sprintf("[%s] %s: SSH ingress from 0.0.0.0/0 is prohibited (%s)", [finding.id, rc.address, finding.control])
}
exception_active(finding) if {
  some exception in data.exceptions.exceptions
  exception.rule_id == finding.id
  exception.resource == finding.address
  exception.owner != ""
  exception.justification != ""
  exception.status == "approved"
  exception.expires_at >= input.evaluation_date
}
