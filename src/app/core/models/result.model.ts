export interface Result<T> {
  isSuccess: boolean;
  mode: number;
  message: string;
  data: T;
}
