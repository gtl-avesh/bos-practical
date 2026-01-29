import express from "express";
import cors from "cors";
import http from "http";
import { ApolloServer } from "@apollo/server";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { typeDefs } from "./schema/index";
import { resolvers } from "./resolvers";
import { connectDB } from "./db/connection";

interface MyContext {
  token?: string;
  user?: any;
}

  async function startServer() {
    const app = express();
    const httpServer = http.createServer(app);

    app.use(
    cors({
      origin: [
        "https://studio.apollographql.com",
        "http://localhost:3000",
        "http://127.0.0.1:3000"
      ],
      credentials: true
    })
  );

  app.use(express.json({ limit: "50mb" }));

  const server = new ApolloServer<MyContext>({
    typeDefs,
    resolvers,
    introspection: true, // REQUIRED for Apollo Studio
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer })
    ]
  });

  await server.start();
  await connectDB();


  app.post("/graphql", async (req, res) => {
    const result = await server.executeHTTPGraphQLRequest({
      httpGraphQLRequest: {
        method: req.method,
        headers: new Map(Object.entries(req.headers as Record<string, string>)) as any,
        search: req.url?.split("?")[1] ?? "",
        body: req.body
      },
      context: async () => ({
        token: req.headers.authorization
      })
    });

    res.status(result.status ?? 200);

    result.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    const body = result.body;

    if (body.kind === "complete") {
      res.send(body.string);
      return;
    }

    if (body.kind === "chunked") {
      let output = "";
      for await (const chunk of body.asyncIterator) {
        output += chunk;
      }
      res.send(output);
    }
  });

  const PORT = Number(process.env.PORT) || 4001;
  httpServer.listen(PORT, () => {
    console.log(`🚀 GraphQL API running at http://localhost:${PORT}/graphql`);
    console.log(`🧪 Use Apollo Studio: https://studio.apollographql.com/sandbox`);
  });
}

startServer().catch((err) => {
  console.error("Server failed to start:", err);
  process.exit(1);
});
