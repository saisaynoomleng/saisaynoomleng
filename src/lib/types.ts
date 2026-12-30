export type ActionResponse<T> =
  | { success: true; message: string }
  | { success: false; errorMessage: string; field?: keyof T };

export type PageParams = {
  params: Promise<{ slug: string }>;
};
