export interface Employee {
  firstName: string;
  lastName: string;
  middleName: string;
  email: string;
  password: string;
  phoneNumber: string;
  birthDate: string;
  programmingLanguage: string;
  country: string;
  bankCard: string;
  role: string;
  position: string;
  salary: string;
  mentorName: string;
  englishLevel: string;
  workingHoursPerWeek: string;
  vacationDates: string;
  githubLink: string;
  linkedinLink: string;
  adminNote: string;
}

export interface EmployeeCreationDTO {
  firstName: string;
  lastName: string;
  middleName: string;
  email: string;
  password: string;
  phoneNumber: string;
  birthDate: string;
  programmingLanguage: string;
  role: string;
}

