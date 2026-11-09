import type { ModuleDefinition } from 'apostrophe';

const url = process.env.APOS_WEBHOOK_URL;
const secret = process.env.APOS_WEBHOOK_SECRET;
const throttle = Number(process.env.APOS_WEBHOOK_THROTTLE_MS ?? 3600000);

export default {
  extend: '@apostrophecms/module',
  init(self: any) {
    self.flushTimer = null;
    self.lastSentAt = 0;

    if (!url) {
      self.apos.util.warn(
        '[webhook] APOS_WEBHOOK_URL is not set; publishing will not notify anything.'
      );
    }
  },
  handlers(self: any) {
    return {
      '@apostrophecms/doc-type:afterPublish': {
        queuePublish() {
          if (!url || self.flushTimer) {
            return;
          }

          const wait = Math.max(0, throttle - (Date.now() - self.lastSentAt));

          self.flushTimer = setTimeout(async () => {
            self.flushTimer = null;
            self.lastSentAt = Date.now();

            try {
              await self.apos.http.post(url, {
                timeout: 5000,
                headers: secret
                  ? { authorization: `Bearer ${secret}` }
                  : undefined
              });
            } catch (err) {
              self.apos.util.error('[webhook] delivery failed:', err);
            }
          }, wait);

          self.flushTimer.unref?.();
        }
      }
    };
  }
} satisfies ModuleDefinition;
