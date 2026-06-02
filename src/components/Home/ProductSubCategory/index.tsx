import { prisma } from "@/lib/prisma";
import ProductSubCategorySlider from "./ProductSubCategorySlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const ProductSubCategory = async () => {
    const subCat = await prisma.productSubCategory.findMany({
        orderBy: {
            createdDate: 'desc',
        },
        take: 9
    });
    const transformedData = subCat.map(item => ({
        id: item.id,
        name: item.name,
        description: item.description || 'Product Category',
        image: `/images/productSubCategory/${item.image}`,
    }));

    return <ProductSubCategorySlider data={transformedData} />;
}

export default ProductSubCategory;