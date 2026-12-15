"use client";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};
