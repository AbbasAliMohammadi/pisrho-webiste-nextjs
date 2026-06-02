import { prisma } from "@/lib/prisma";
import LatestProjectSlider from "./LatestProjectSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const LatestProjects = async () => {
    const subCat = await prisma.projectAndCustomer.findMany({
        orderBy: {
            createdDate: 'desc',
        },
        take: 9,
    });
    const transformedData = subCat.map(item => ({
        title: item.title,
        description: item.description || 'Product Category',
        photo: `/images/projectAndCustomer/${item.photo}`,
    }));

    return <LatestProjectSlider data={transformedData} />;
}

export default LatestProjects;