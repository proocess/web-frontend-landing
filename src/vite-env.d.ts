/// <reference types="vite/client" />

interface ImportMetaEnv {
  // URL base de svc-users-python, sin /api/v1. Ej.: https://users.proocess.com
  readonly VITE_LEADS_API_URL?: string
}
