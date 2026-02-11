export interface AiFormFillResponse {
  formKey: string;
  fields?: Record<string, any>;
  clarification?: string;
  explanation?: string;
  navigation?: {
    page: string;
  };
}
