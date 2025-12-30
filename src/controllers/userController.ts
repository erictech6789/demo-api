import { prisma } from "./db";

export class UserController {
  async getUser(req: any, res: any) {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id }
    });

    return res.json(user);
  }
}
