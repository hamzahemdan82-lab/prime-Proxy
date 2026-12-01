import express from "express";
import { createBareServer } from "@tomphttp/bare-server-node";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const bare = createBareServer("/bare/");

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use("/uv/", express.static(path.join(__dirname, "node_modules/@titaniumnetwork-dev/ultraviolet/dist/")));

app.use((req, res, next) => {
  if (bare.shouldRoute(req)) {
    bare.routeRequest(req, res);
  } else {
    next();
  }
});

app.use((req, res, next) => {
  if (bare.shouldRoute(req)) {
    bare.routeUpgrade(req, req.socket, req.head);
  } else {
    next();
  }
});

if (process.env.VERCEL !== "1") {
  app.listen(PORT, () => {
    console.log("Ultraviolet running on " + PORT);
  });
}

export default app;