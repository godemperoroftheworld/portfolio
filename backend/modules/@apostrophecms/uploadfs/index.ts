import type { ModuleDefinition } from 'apostrophe';

const useS3 = Boolean(
  process.env.APOS_S3_BUCKET &&
    process.env.APOS_S3_KEY &&
    process.env.APOS_S3_SECRET
);

export default {
  options: {
    uploadfs: useS3
      ? {
          storage: 's3',
          endpoint: process.env.APOS_S3_ENDPOINT,
          key: process.env.APOS_S3_KEY,
          secret: process.env.APOS_S3_SECRET,
          bucket: process.env.APOS_S3_BUCKET,
          region: process.env.APOS_S3_REGION || 'auto',
          style: 'path',
          bucketObjectsACL: 'private',
          ...(process.env.APOS_S3_CDN_URL
            ? { cdn: { enabled: true, url: process.env.APOS_S3_CDN_URL } }
            : {})
        }
      : {}
  }
} satisfies ModuleDefinition;
