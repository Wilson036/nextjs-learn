import React from "react";

const BlogSlugPage = ({
  params,
}: {
  params: { category: string; slug: string };
}) => {
  return (
    <div>
      BlogSlugPage {params.category} {params.slug}
    </div>
  );
};

export default BlogSlugPage;
