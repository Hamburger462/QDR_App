// Request bodies for POST /api/events and PUT /api/events/{id}.
// `date` is an ISO 8601 string: send new Date(...).toISOString() so the API receives UTC.

export interface CreateEventRequest {
    name: string;
    description?: string;
    date: string;
    location: string;
    organizationId: string;
}

// Every field is optional: anything left out stays unchanged on the server.
export interface UpdateEventRequest {
    name?: string;
    description?: string;
    date?: string;
    location?: string;
}

// Shape of each item in a 400 response when validation fails.
export interface ValidationError {
    propertyName: string;
    errorMessage: string;
}