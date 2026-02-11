export interface FormConfig {
  allowedFields: string[];
}

export const formConfig: Record<string, FormConfig> = {
  'appointment-form-details': {
    allowedFields: [
      'name',
      'phone',
      'email',
      'appointmentType',
      'appointmentDate',
    ],
  },
};
module.exports = {
  'appointment-form-details': {
    allowedFields: [
      'name',
      'phone',
      'email',
      'appointmentType',
      'appointmentDate',
    ],
  },
};
