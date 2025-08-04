export const validateCheckoutForm = (data: {
  fullName: string;
  shippingAddress: string;
  phoneNumber: string;
}) => {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (data.fullName.length < 3) {
    errors.fullName = "Full name must be at least 3 characters";
  }

  if (!data.shippingAddress.trim()) {
    errors.shippingAddress = "Shipping address is required";
  } else if (data.shippingAddress.length < 10) {
    errors.shippingAddress = "Address must be at least 10 characters";
  }

  if (!data.phoneNumber.trim()) {
    errors.phoneNumber = "Phone number is required";
  } else if (!/^\d{10,15}$/.test(data.phoneNumber)) {
    errors.phoneNumber = "Phone number must be 10-15 digits";
  }

  return errors;
};
