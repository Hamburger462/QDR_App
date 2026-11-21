// Request bodies for POST /api/users (admin only) and PUT /api/users/{id}.

export interface CreateUserRequest {
    username: string;
    email: string;
    password: string;
}

// Every field is optional: anything left out stays unchanged on the server.
export interface UpdateUserRequest {
    username?: string;
    email?: string;
}