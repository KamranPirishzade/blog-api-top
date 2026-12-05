export type FormState<Field extends string> = {
  values?: Partial<Record<Field, string>>;
  fieldErrors?: Partial<Record<Field, string[]>>;
  error?: string;
};
