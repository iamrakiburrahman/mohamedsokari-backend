import { StatusCodes } from 'http-status-codes';
import { ICategory } from './category.interface';
import { Category } from './category.model';
import unlinkFile from '../../../shared/unlinkFile';
import AppError from '../../../errors/AppError';
import QueryBuilder from '../../builder/QueryBuilder';
import Product from '../products/products.model';

const addCategoryCountsToProducts = async () => {
     // Step 1: Aggregate category counts for all products (not deleted)
     const categoryCounts = await Product.aggregate([
          {
               $match: { isDeleted: { $ne: true } }, // just in case
          },
          {
               $group: {
                    _id: '$category',
                    count: { $sum: 1 },
               },
          },
     ]);

     // Step 2: Build a map { categoryName: count }
     const countsMap = categoryCounts.reduce(
          (acc, item) => {
               acc[item._id] = item.count;
               return acc;
          },
          {} as Record<string, number>,
     );
};

const createCategoryToDB = async (payload: ICategory) => {
     const { name, image } = payload;
     const isExistName = await Category.findOne({ name: name });

     if (isExistName) {
          unlinkFile(image);
          throw new AppError(StatusCodes.NOT_ACCEPTABLE, 'This Category Name Already Exist');
     }

     const createCategory: any = await Category.create(payload);
     if (!createCategory) {
          unlinkFile(image);
          throw new AppError(StatusCodes.BAD_REQUEST, 'Failed to create Category');
     }

     return createCategory;
};

const getCategoriesFromDB = async (query: Record<string, unknown>) => {
     // Step 1: Build the categories query with QueryBuilder
     const queryBuilder = new QueryBuilder(Category.find({}), query);

     // Execute chained query features: sort, paginate, select fields, filter, search
     const categories = await queryBuilder.sort().paginate().fields().filter().search([])
          .modelQuery;

     // Get pagination/meta info
     const meta = await queryBuilder.countTotal();

     // Step 2: Aggregate product counts grouped by category name
     const categoryCounts = await Product.aggregate([
          { $match: { isDeleted: { $ne: true } } },
          {
               $group: {
                    _id: '$category', // group by product category field
                    count: { $sum: 1 }, // count products in each category
               },
          },
     ]);
     const countsMap = categoryCounts.reduce(
          (acc, item) => {
               acc[item._id] = item.count;
               return acc;
          },
          {} as Record<string, number>,
     );
     const categoriesWithCounts = categories.map((category: any) => {
          const countCat = countsMap[category.name] || 0;

          return {
               ...category.toObject(),
               countCat,
          };
     });

     // Return the meta info and updated categories array
     return {
          meta,
          result: categoriesWithCounts,
     };
};

const updateCategoryToDB = async (id: string, payload: ICategory) => {
     const isExistCategory: any = await Category.findById(id);

     if (!isExistCategory) {
          throw new AppError(StatusCodes.BAD_REQUEST, "Category doesn't exist");
     }

     if (payload.image && isExistCategory?.image) {
          unlinkFile(isExistCategory?.image);
     }

     const updateCategory = await Category.findOneAndUpdate({ _id: id }, payload, {
          new: true,
     });

     return updateCategory;
};

const deleteCategoryToDB = async (id: string): Promise<ICategory | null> => {
     const deleteCategory = await Category.findByIdAndDelete(id);
     if (!deleteCategory) {
          throw new AppError(StatusCodes.BAD_REQUEST, "Category doesn't exist");
     }
     return deleteCategory;
};

export const CategoryService = {
     createCategoryToDB,
     getCategoriesFromDB,
     updateCategoryToDB,
     deleteCategoryToDB,
};
