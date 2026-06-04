export type SignupStep = "phone" | "profile" | "security";

export interface SignupFormData {
  phone: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  handle: string;
  pin: string;
  confirmPin: string;
}

export const signupSteps: { id: SignupStep; label: string }[] = [
  { id: "phone", label: "Phone" },
  { id: "profile", label: "Profile" },
  { id: "security", label: "Security" },
];

export const initialSignupFormData: SignupFormData = {
  phone: "",
  firstName: "",
  lastName: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  handle: "",
  pin: "",
  confirmPin: "",
};

export interface LoginFormData {
  email: string;
  password: string;
  otp: string;
}

export const initialLoginFormData: LoginFormData = {
  email: "",
  password: "",
  otp: "",
};
