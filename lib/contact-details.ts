/** The ten digits of an Indian mobile number, as the backend stores it, or "" when it is not one. */
export const mobileDigits = (value: string) => /^(?:\+?91|0)?([6-9]\d{9})$/.exec(value.replace(/[\s-]/g, ""))?.[1] ?? "";

export const mobileHelp = "Enter a 10-digit Indian mobile number, like 98765 43210.";
export const isEmail = (value: string) => value.length <= 254 && /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(value);
export const emailHelp = "Enter an email address, like name@example.com.";
