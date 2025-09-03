type BaseOutput<T> = {
  errors?: string[];
  message?: string;
  currentPage?: number;
  pageSize?: number;
  totalPages?: number;
  data?: T;
};

export default BaseOutput;
