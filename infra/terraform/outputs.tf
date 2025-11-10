output "ecr_web"   { value = aws_ecr_repository.web.repository_url }
output "ecr_api"   { value = aws_ecr_repository.api.repository_url }
output "ecr_worker"{ value = aws_ecr_repository.worker.repository_url }
