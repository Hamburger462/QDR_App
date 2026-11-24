import type { Org } from "~/shared/types/org";

export type OrgPosition = "Owner" | "Admin" | "Organizer" | "Member";

// An organization as returned by GET /api/orgs/me: the organization plus the user's position in it
export interface UserOrg extends Org {
    position: OrgPosition;
}