/** Carries an email from any page to the booking form. It stays in memory and is gone when the tab closes. */
let email = "";

export const rememberEmail = (value: string) => {
  email = value;
};

export const rememberedEmail = () => email;
