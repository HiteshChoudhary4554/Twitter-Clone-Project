const signUpError = {
  fullname: "Full name is required",
  username: {
    required: "Username is required",
    maxLength: "Username cannot exceed 20 characters",
  },
  email: {
    required: "Email is required",
    pattern: "Please enter a valid email address",
  },
  password: {
    required: "Password is required",
    maxLength: "Password cannot exceed 10 characters",
    minLength: "Password must be at least 8 characters long",
  },
  file: {
    required: "Please upload a file",
  },
  bio: {
    required: "Bio is required",
  },
  content : {
    required: "content is required"
  },
};
export default signUpError;
