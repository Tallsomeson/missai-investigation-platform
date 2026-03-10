import { Bucket } from "encore.dev/storage/objects";

export const uploadsBucket = new Bucket("missai-uploads", { public: true });
