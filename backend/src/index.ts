import { PrismaPg } from "@prisma/adapter-pg";
import express, {
	type NextFunction,
	type Request,
	type Response,
} from "express";
import { PrismaClient } from "../generated/prisma/client";

const app = express();
const prisma = new PrismaClient({
	adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

app.get("/api/posts", async (_req: Request, res: Response) => {
	const posts = await prisma.post.findMany({
		select: {
			id: true,
			title: true,
		},
	});

	res.json(posts);
});

app.use((_req: Request, res: Response) => {
	res.sendStatus(404);
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
	console.error(err);
	res.sendStatus(500);
});

const port = process.env.PORT ?? 3000;

app.listen(port, (err) => {
	if (err) {
		console.error(err);
	} else {
		console.log(`listening on port ${port}`);
	}
});
