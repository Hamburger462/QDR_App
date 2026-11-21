// Request bodies for POST /api/orgs and PUT /api/orgs/{id}.

export interface CreateOrgRequest {
    name: string;
    description?: string;
    email: string;
}

// Every field is optional: anything left out stays unchanged on the server.
export interface UpdateOrgRequest {
    name?: string;
    description?: string;
    email?: string;
}