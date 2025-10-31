export const Pagination = (pageNo, limitNo) => {
    const page = Math.max(1, parseInt(pageNo)) || 1;
    const limit = Math.min(50, parseInt(limitNo)) || 10;
    const skip = (page - 1) * limit;

    return { skip, limit };
};

