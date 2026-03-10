import { api } from "encore.dev/api";
import { uploadsBucket } from "./index";

interface UploadUrlParams {
  filename: string;
  contentType?: string;
}

interface UploadUrlResponse {
  upload_url: string;
  public_url: string;
  object_name: string;
}

// Generates a signed upload URL for case photos or sighting photos.
export const uploadUrl = api<UploadUrlParams, UploadUrlResponse>(
  { expose: true, method: "POST", path: "/storage/upload-url" },
  async ({ filename, contentType }) => {
    const ext = filename.split(".").pop() ?? "jpg";
    const objectName = crypto.randomUUID() + "." + ext;

    const { url } = await uploadsBucket.signedUploadUrl(objectName, { ttl: 3600 });
    const publicUrl = uploadsBucket.publicUrl(objectName);

    return {
      upload_url: url,
      public_url: publicUrl,
      object_name: objectName,
    };
  }
);
