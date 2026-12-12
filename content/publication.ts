export type PublicationInfo = {
  appName: string;
  version: string;
  publisherName: string | null;
  supportEmail: string | null;
  androidPackage: string | null;
  privacyPolicyUrl: `https://${string}` | null;
  targetAudience: string | null;
  policyReviewedOn: string;
  configured: boolean;
};
