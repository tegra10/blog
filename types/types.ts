export interface BlogPostInterface {
  id: string;
  title: string;
  description: string;
  category: string;
  imageURL?: string | null;
  createdAt: Date;
}

export interface PostGallerryInterface {
  post: BlogPostInterface[];
}

export interface FormPropsInterface {
  initialValues: {
    title: string;
    description: string;
    category: string;
    imageUrl?: string;
  };
  onSubmit: (formData: FormData) => Promise<void>;
  submitButtonLabel: string;
  imagePreviewUrl?: string;
}
