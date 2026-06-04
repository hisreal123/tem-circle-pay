import type { CampaignDetail } from "../circleboost.types";

export const mockCampaignDetail: CampaignDetail = {
  id: "rebuild-mama-ngozi-shop",
  title: "Rebuild Mama Ngozi's Shop",
  creatorName: "Chukwuemeka Obi",
  closesAt: "2026-12-14",
  state: "live",
  raisedNgn: 1_840_000,
  targetNgn: 3_000_000,
  contributorCount: 47,
  daysLeft: 11,
  refundNotice: {
    message:
      "This campaign did not reach its goal. Your refund of ₦96,000 is being processed. A ₦50 processing fee applies.",
    learnMoreHref: "#",
  },
  milestones: [
    {
      id: "m1",
      title: "Foundation & Materials",
      state: "completed",
    },
    {
      id: "m2",
      title: "Shop Structure & Roofing",
      state: "voting",
      voteApprovalPercent: 68,
      description: "Release ₦450,000 for roofing materials to Okonkwo Construction Ltd.",
    },
    {
      id: "m3",
      title: "Interior Fittings",
      state: "locked",
    },
  ],
  activeProposal: {
    id: "p1",
    title: "Release ₦450,000 for roofing materials to Okonkwo Construction Ltd.",
    amountNgn: 450_000,
    recipient: "Okonkwo Construction Ltd.",
    userWeightPercent: 3.2,
    userAmountNgn: 96_000,
  },
  disbursementRecipient: {
    name: "Ngozi Adaeze Okonkwo",
    verified: true,
  },
  contributors: [
    {
      id: "c1",
      name: "Tunde Igbinedion",
      weightPercent: 7.6,
      amountNgn: 228_000,
      initials: "TI",
      avatarColor: "bg-emerald-100 text-emerald-700",
    },
    {
      id: "c2",
      name: "Amaka Okoro",
      weightPercent: 5.8,
      amountNgn: 174_000,
      initials: "AO",
      avatarColor: "bg-blue-100 text-blue-700",
    },
    {
      id: "c3",
      name: "Emeka Obi",
      weightPercent: 4.7,
      amountNgn: 141_000,
      initials: "EO",
      avatarColor: "bg-purple-100 text-purple-700",
    },
    {
      id: "c4",
      name: "Femi Ogunleye",
      weightPercent: 3.9,
      amountNgn: 117_000,
      initials: "FO",
      avatarColor: "bg-amber-100 text-amber-700",
    },
  ],
  storeImageAlt: "Mama Ngozi's Provision Store",
};
