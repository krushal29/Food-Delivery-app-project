import CategoryModel from "../models/CategoryModel.js";


const setCategory = async (req, res) => {
    const { CategoryName, TotalItemSell, Profits, searchCount,ProductName } = req.body;

    const CategoryData = {
        CategoryName: CategoryName,
        TotalItemSell: TotalItemSell,
        Profits: Profits,
        searchCount: searchCount,
        ProductName
    }

    if (!CategoryName || !TotalItemSell || !Profits || !searchCount) return res.status(400).json({ data: false, message: "Error in send data" });

    const existingCategory = await CategoryModel.findOne({ CategoryName });
    if (existingCategory) {
        const TotalItemSell1 = Number(existingCategory?.TotalItemSell) + Number(TotalItemSell);
        const Profits1 = Number(existingCategory?.Profits) + Number(Profits);
        const searchCount1 = Number(existingCategory?.searchCount) + Number(searchCount);

        await CategoryModel.updateOne({ CategoryName }, { $set: { TotalItemSell: TotalItemSell1, Profits: Profits1, searchCount: searchCount1 } });
        return res.status(201).json({ data: true, message: "data update sucessfull" });
    }

    const category = await CategoryModel.create(CategoryData);
    console.log(category);
    if (category) {
        return res.status(201).json({ data: true, message: "Data added successfull!!" });
    }
    else {
        return res.status(400).json({ data: false, message: "error during data added!!!" });
    }
}


export default setCategory;