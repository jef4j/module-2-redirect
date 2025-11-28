variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Nombre de este proyecto (Modulo 2)"
  type        = string
  default     = "module-2-redirect"
}

variable "environment" {
  description = "Environment (dev, prod)"
  type        = string
  default     = "dev"
}

variable "lambda_zip_path" {
  description = "Ruta al archivo ZIP"
  type        = string
}


variable "module_1_name" {
  description = "Nombre del proyecto del Módulo 1 para buscar sus recursos"
  type        = string
  default     = "Module-1-shor" 
}

variable "api_gateway_id" {
  description = "ID del API Gateway (se obtendrá automáticamente en el deploy)"
  type        = string
}