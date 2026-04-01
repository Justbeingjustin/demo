export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Launchboard Workspace API",
    version: "1.0.0",
    description:
      "OpenAPI document for the local Next.js + Supabase application. Authentication endpoints manage the browser session, while projects and settings endpoints require an authenticated user.",
  },
  servers: [{ url: "/", description: "Current app origin" }],
  tags: [
    { name: "Auth" },
    { name: "Projects" },
    { name: "Settings" },
  ],
  paths: {
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Sign in with email and password",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthCredentialsInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Logged in",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AuthSessionResponse" },
              },
            },
          },
          "400": { $ref: "#/components/responses/BadRequest" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/api/auth/signup": {
      post: {
        tags: ["Auth"],
        summary: "Create an account",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthCredentialsInput" },
            },
          },
        },
        responses: {
          "201": {
            description: "Account created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AuthSessionResponse" },
              },
            },
          },
          "400": { $ref: "#/components/responses/BadRequest" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/api/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Sign out the current session",
        responses: {
          "200": {
            description: "Logged out",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LogoutResponse" },
              },
            },
          },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/api/auth/session": {
      get: {
        tags: ["Auth"],
        summary: "Get the current authenticated user",
        responses: {
          "200": {
            description: "Authenticated session found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AuthSessionResponse" },
              },
            },
          },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/api/projects": {
      get: {
        tags: ["Projects"],
        summary: "List projects for the authenticated workspace user",
        security: [{ cookieAuth: [] }],
        responses: {
          "200": {
            description: "Projects returned",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProjectsListResponse" },
              },
            },
          },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
      post: {
        tags: ["Projects"],
        summary: "Create a project",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateProjectInput" },
            },
          },
        },
        responses: {
          "201": {
            description: "Project created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProjectResponse" },
              },
            },
          },
          "400": { $ref: "#/components/responses/BadRequest" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/api/settings": {
      get: {
        tags: ["Settings"],
        summary: "Get the current user's profile settings",
        security: [{ cookieAuth: [] }],
        responses: {
          "200": {
            description: "Profile returned",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProfileResponse" },
              },
            },
          },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
      patch: {
        tags: ["Settings"],
        summary: "Update the current user's profile settings",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateSettingsInput" },
            },
          },
        },
        responses: {
          "200": {
            description: "Profile updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProfileResponse" },
              },
            },
          },
          "400": { $ref: "#/components/responses/BadRequest" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "500": { $ref: "#/components/responses/ServerError" },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "sb-access-token",
        description:
          "Supabase session cookie set by the local auth endpoints. Browser-based docs calls use the current logged-in session.",
      },
    },
    responses: {
      Unauthorized: {
        description: "The request requires a valid authenticated session.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
      BadRequest: {
        description: "Validation failed for the submitted payload.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
      ServerError: {
        description: "The server could not complete the request.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ErrorResponse" },
          },
        },
      },
    },
    schemas: {
      AuthCredentialsInput: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email", example: "you@example.com" },
          password: { type: "string", minLength: 8, example: "super-secret-password" },
        },
      },
      AuthUser: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          email: { type: "string", format: "email", example: "you@example.com" },
        },
      },
      AuthSessionResponse: {
        type: "object",
        properties: {
          session: { type: "boolean", example: true },
          requiresEmailConfirmation: {
            type: "boolean",
            example: false,
          },
          user: { $ref: "#/components/schemas/AuthUser" },
        },
      },
      LogoutResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
        },
      },
      Project: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          owner_id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Website refresh" },
          description: {
            type: "string",
            nullable: true,
            example: "Refresh the public marketing site.",
          },
          created_at: {
            type: "string",
            format: "date-time",
          },
          updated_at: {
            type: "string",
            format: "date-time",
          },
        },
      },
      CreateProjectInput: {
        type: "object",
        required: ["name"],
        properties: {
          name: {
            type: "string",
            minLength: 2,
            maxLength: 120,
            example: "Website refresh",
          },
          description: {
            type: "string",
            maxLength: 600,
            example: "Refresh the public marketing site.",
          },
        },
      },
      ProjectsListResponse: {
        type: "object",
        properties: {
          projects: {
            type: "array",
            items: { $ref: "#/components/schemas/Project" },
          },
        },
      },
      ProjectResponse: {
        type: "object",
        properties: {
          project: { $ref: "#/components/schemas/Project" },
        },
      },
      Profile: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          email: { type: "string", format: "email", example: "you@example.com" },
          full_name: { type: "string", nullable: true, example: "Jamie Rivera" },
          company: { type: "string", nullable: true, example: "Launchboard" },
          website: {
            type: "string",
            nullable: true,
            format: "uri",
            example: "https://example.com",
          },
          created_at: {
            type: "string",
            format: "date-time",
          },
          updated_at: {
            type: "string",
            format: "date-time",
          },
        },
      },
      UpdateSettingsInput: {
        type: "object",
        properties: {
          full_name: {
            type: "string",
            nullable: true,
            maxLength: 120,
            example: "Jamie Rivera",
          },
          company: {
            type: "string",
            nullable: true,
            maxLength: 120,
            example: "Launchboard",
          },
          website: {
            type: "string",
            nullable: true,
            format: "uri",
            maxLength: 200,
            example: "https://example.com",
          },
        },
      },
      ProfileResponse: {
        type: "object",
        properties: {
          profile: { $ref: "#/components/schemas/Profile" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string", example: "Unauthorized" },
        },
      },
    },
  },
} as const;
