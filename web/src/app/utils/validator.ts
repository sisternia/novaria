// File: src/app/utils/validator.ts
export const validateForm = (
  values: { [key: string]: string },
  labels: { [key: string]: string }
) => {
  const errors: { [key: string]: string } = {};
  Object.keys(values).forEach((key) => {
    if (!values[key] || values[key].trim() === '') {
      errors[key] = `${labels[key]} không được để trống`;
    }
  });
  return errors;
};

// Validate Verify chỉ báo lỗi 1 lần
export const validateVerify = (values: string[]) => {
  const isEmpty = values.some((val) => !val || val.trim() === '');
  return isEmpty ? 'Mã xác minh không được để trống' : '';
};
