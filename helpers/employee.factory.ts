
export interface NewUserCreationDTO {
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    middleName: string,
    birthDate: string,
    phone: string,
    programmingLanguage: string,
    country: string,
    bankCard: string,
    linkedinLink: string,
    githubLink: string,
    hireDate: string,
    adminNote: string,
    projectId: [string],
    englishLevel: string,
    vacationDates: [string],
    mentorName: string,
    position: string,
    salary: string,
    role: string,
    workingHoursPerWeek: string
}

export interface NewAccountCreationDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  middleName: string;
  birthDate: string;
  phone: string;
  programmingLanguage: string;
  role: string;
  secretWord: string;
}