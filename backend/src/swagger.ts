import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "crud-api",
            version: "1.0.0"
        },
        servers: [{ url: "http://localhost:3002" }],
        components: {
            schemas: {
                User: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        name: { type: "string", example: "Anna" },
                        email: { type: "string", example: "anna@mail.am" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
            },
        },
    },
    apis: ["./src/routes/*.ts"]
}

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;