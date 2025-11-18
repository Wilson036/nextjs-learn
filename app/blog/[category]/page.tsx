import React from "react";

const BlogCategoryPage = ({ params }: { params: { category: string } }) => {
  return <div>BlogCategoryPage {params.category}</div>;
};

export default BlogCategoryPage;
