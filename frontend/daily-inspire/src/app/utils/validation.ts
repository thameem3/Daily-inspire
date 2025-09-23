export const validation = {
  name: (value: string) => /^[a-zA-Z ]{2,30}$/.test(value), 
  email: (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), 
  password: (value: string) =>
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,20}$/.test(value),
};
