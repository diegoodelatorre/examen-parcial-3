
import  type { Request, Response } from "express";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async getCategories(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      const offset = (page - 1) * limit;
      const categories = await Category.findAll({ limit, offset });
      const count = await Category.count();

      res.status(200).json({
        data: categories,
        page,
        limit,
        count
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    req.body.name = req.body.name.trim();
    req.body.description = req.body.description.trim();

    try {
      const existingCategory = await Category.findOne({ where: { name: req.body.name } });
      if (existingCategory) {
        return res.status(409).json({ message: "category already exists" });
      }
      const category = await Category.create(req.body);
      res.status(201).json({ message: "category created", category });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}
