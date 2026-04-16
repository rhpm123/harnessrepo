export interface UserInput {
  email: string
  password: string
  name: string
}

export interface UserRecord {
  id: string
  email: string
  name: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
