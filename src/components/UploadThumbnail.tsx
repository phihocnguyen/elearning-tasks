import React, { useRef } from "react";
import { Button, Typography, Stack } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import type { CourseFormData } from "../types";

interface UploadThumbnailProps {
  control: Control<CourseFormData>;
}

const UploadThumbnail: React.FC<UploadThumbnailProps> = ({ control }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  return (
    <Controller
      name="thumbnail"
      control={control}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <Stack spacing={1}>
          <Button variant="outlined" onClick={() => inputRef.current?.click()}>
            Chọn Thumbnail
          </Button>
          {value && (
            <img
              src={value}
              alt="preview"
              style={{ width: "200px", height: "120px", borderRadius: "8px" }}
            />
          )}

          <input
            type="file"
            accept="image/*"
            ref={inputRef}
            style={{ display: "none" }}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) {
                const base64 = await toBase64(file);
                onChange(base64);
              }
            }}
          />

          {error && (
            <Typography variant="caption" color="error">
              {error.message}
            </Typography>
          )}
        </Stack>
      )}
    />
  );
};

export default UploadThumbnail;
