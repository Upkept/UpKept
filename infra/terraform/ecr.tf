resource "aws_ecr_repository" "web"   { name = "${var.project}-web"   image_tag_mutability = "MUTABLE" }
resource "aws_ecr_repository" "api"   { name = "${var.project}-api"   image_tag_mutability = "MUTABLE" }
resource "aws_ecr_repository" "worker"{ name = "${var.project}-worker" image_tag_mutability = "MUTABLE" }
