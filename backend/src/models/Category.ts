import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();
interface ICategory extends Model {
    id: number,
    name: string,
    description: string,
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date
}

const Category = sequelize.define<ICategory>(
    "Category",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type:  DataTypes.STRING,
            allowNull: false,
        },
    },
    { timestamps: true },
);

export default Category;